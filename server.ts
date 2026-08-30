import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { INITIAL_DATA } from "./src/data/initialData";
import { AppData, FeedbackItem, CharacterItem, CharacterGameProfile } from "./src/types";

dotenv.config();

let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!genAIClient && process.env.GEMINI_API_KEY) {
    genAIClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return genAIClient;
}

const DATA_DIR = path.join(process.cwd(), "server_data");
const DATA_FILE = path.join(DATA_DIR, "app-state.json");
const BACKUP_FILE = path.join(DATA_DIR, "app-state.backup.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error("Error creating data directory:", err);
  }
}

// In-memory data cache and lastModified timestamp
let currentAppData: AppData = INITIAL_DATA;
let serverLastModified: number = 1; // Default to 1 (baseline) so any client with saved changes will sync up

// Load saved data from disk or backup if exists
try {
  let loaded = false;
  if (fs.existsSync(DATA_FILE)) {
    try {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.data ? parsed.data.characters : parsed.characters)) {
        if (parsed.data && parsed.lastModified) {
          currentAppData = parsed.data;
          serverLastModified = Number(parsed.lastModified) || 1000;
        } else {
          currentAppData = parsed;
          serverLastModified = 1000;
        }
        loaded = true;
        console.log(`[STORAGE] Loaded existing app data from ${DATA_FILE} (timestamp: ${serverLastModified})`);
      }
    } catch (e) {
      console.warn(`[STORAGE WARNING] Corrupt or unreadable ${DATA_FILE}, attempting backup...`, e);
    }
  }

  if (!loaded && fs.existsSync(BACKUP_FILE)) {
    try {
      const rawBackup = fs.readFileSync(BACKUP_FILE, "utf-8");
      const parsedBackup = JSON.parse(rawBackup);
      if (parsedBackup && (parsedBackup.data ? parsedBackup.data.characters : parsedBackup.characters)) {
        currentAppData = parsedBackup.data || parsedBackup;
        serverLastModified = Number(parsedBackup.lastModified) || 1000;
        loaded = true;
        console.log(`[STORAGE] Restored app data from backup file (timestamp: ${serverLastModified})`);
      }
    } catch (e) {
      console.warn(`[STORAGE WARNING] Could not read backup file:`, e);
    }
  }

  if (!loaded) {
    // Baseline initial data
    serverLastModified = 1;
    saveDataToDisk(INITIAL_DATA, 1);
    console.log("[STORAGE] Initialized baseline app data on disk.");
  }
} catch (err) {
  console.error("Error reading persistent app-state.json:", err);
}

function saveDataToDisk(data: AppData, timestamp?: number): boolean {
  try {
    currentAppData = data;
    serverLastModified = timestamp && timestamp > 0 ? timestamp : Date.now();
    const payload = JSON.stringify(
      {
        version: "1.0",
        lastModified: serverLastModified,
        updatedAt: new Date(serverLastModified).toISOString(),
        data: currentAppData,
      },
      null,
      2
    );

    const tempFile = `${DATA_FILE}.tmp`;
    fs.writeFileSync(tempFile, payload, "utf-8");
    fs.renameSync(tempFile, DATA_FILE);

    // Keep safe backup
    fs.writeFileSync(BACKUP_FILE, payload, "utf-8");
    return true;
  } catch (err) {
    console.error("[STORAGE SAVE ERROR]:", err);
    try {
      // Fallback direct write
      fs.writeFileSync(DATA_FILE, JSON.stringify({ data, lastModified: Date.now() }, null, 2), "utf-8");
      return true;
    } catch (e2) {
      console.error("[STORAGE FATAL]: Could not write to disk:", e2);
      return false;
    }
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));

  // API Endpoints
  // 1. Get all current synced data
  app.get("/api/data", (req, res) => {
    res.json({
      success: true,
      data: currentAppData,
      lastModified: serverLastModified,
      updatedAt: new Date(serverLastModified).toISOString(),
    });
  });

  // 2. Save full synced data (from Creator updates, edits, deletes, additions)
  app.post("/api/data", (req, res) => {
    try {
      const body = req.body;
      const incomingData: AppData = body?.data || body;
      const clientLastModified = body?.clientLastModified ? Number(body.clientLastModified) : Date.now();

      if (!incomingData || !incomingData.characters || !incomingData.profile) {
        return res.status(400).json({ success: false, error: "Dữ liệu không hợp lệ." });
      }

      saveDataToDisk(incomingData, clientLastModified);
      console.log(`[DATA SYNC] App data successfully updated and saved to disk at ${new Date(serverLastModified).toISOString()}`);
      return res.json({
        success: true,
        message: "Đồng bộ dữ liệu thành công!",
        data: currentAppData,
        lastModified: serverLastModified,
      });
    } catch (err: any) {
      console.error("[DATA SYNC ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi lưu dữ liệu." });
    }
  });

  // 2b. Intelligent Sync endpoint
  app.post("/api/sync", (req, res) => {
    try {
      const { clientData, clientLastModified } = req.body;
      const clientTime = Number(clientLastModified) || 0;

      // If client has valid data and is newer than server, update server
      if (clientData && clientData.characters && (serverLastModified <= 1000 || clientTime > serverLastModified)) {
        saveDataToDisk(clientData, clientTime > 0 ? clientTime : Date.now());
        console.log(`[SYNC] Server updated with client's newer data (${clientTime} > ${serverLastModified})`);
        return res.json({
          success: true,
          action: "server_updated",
          data: currentAppData,
          lastModified: serverLastModified,
        });
      }

      // If server is newer than client, send server's latest data to client
      if (serverLastModified > clientTime && serverLastModified > 1000) {
        return res.json({
          success: true,
          action: "client_updated",
          data: currentAppData,
          lastModified: serverLastModified,
        });
      }

      // Already in sync
      return res.json({
        success: true,
        action: "in_sync",
        data: currentAppData,
        lastModified: serverLastModified,
      });
    } catch (err: any) {
      console.error("[SYNC ERROR]:", err);
      return res.json({
        success: true,
        data: currentAppData,
        lastModified: serverLastModified,
      });
    }
  });

  // 2c. Direct endpoint to add feedback / comment seamlessly
  app.post("/api/feedback", (req, res) => {
    try {
      const newFb = req.body;
      if (!newFb || !newFb.userName || !newFb.content) {
        return res.status(400).json({ success: false, error: "Vui lòng nhập đầy đủ tên và nội dung." });
      }
      const feedbackItem: FeedbackItem = {
        id: `fb-${Date.now()}`,
        userName: newFb.userName,
        targetName: newFb.targetName || "Vũ trụ Mộng Tàn",
        avatarIcon: newFb.avatarIcon || "🦊",
        content: newFb.content,
        rating: Number(newFb.rating) || 5,
        likes: 1,
        createdAt: new Date().toISOString().split("T")[0],
        userLink: newFb.userLink || "",
      };

      currentAppData = {
        ...currentAppData,
        feedbacks: [feedbackItem, ...(currentAppData.feedbacks || [])],
      };
      saveDataToDisk(currentAppData, Date.now());
      console.log(`[FEEDBACK] Added new feedback from ${newFb.userName}`);

      return res.json({
        success: true,
        data: currentAppData,
        newItem: feedbackItem,
        lastModified: serverLastModified,
      });
    } catch (err: any) {
      console.error("[FEEDBACK ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi lưu feedback." });
    }
  });

  // 2d. Atomic like endpoint for Real-Time synchronization across all devices and users
  app.post("/api/like", (req, res) => {
    try {
      const { type, id, delta } = req.body;
      const change = Number(delta) === -1 ? -1 : 1;
      let newLikes = 0;
      let found = false;

      if (type === "author") {
        const currentAuthorLikes = Number(currentAppData.profile?.authorLikes) || 520;
        newLikes = Math.max(0, currentAuthorLikes + change);
        currentAppData = {
          ...currentAppData,
          profile: {
            ...currentAppData.profile,
            authorLikes: newLikes,
          },
        };
        found = true;
      } else if (type === "char") {
        currentAppData = {
          ...currentAppData,
          characters: (currentAppData.characters || []).map((c) => {
            if (c.id === id) {
              found = true;
              newLikes = Math.max(0, (Number(c.likes) || 0) + change);
              return { ...c, likes: newLikes };
            }
            return c;
          }),
        };
      } else if (type === "ow") {
        currentAppData = {
          ...currentAppData,
          openWorlds: (currentAppData.openWorlds || []).map((w) => {
            if (w.id === id) {
              found = true;
              newLikes = Math.max(0, (Number(w.likes) || 0) + change);
              return { ...w, likes: newLikes };
            }
            return w;
          }),
        };
      } else if (type === "gallery") {
        currentAppData = {
          ...currentAppData,
          gallery: (currentAppData.gallery || []).map((g) => {
            if (g.id === id) {
              found = true;
              newLikes = Math.max(0, (Number(g.likes) || 0) + change);
              return { ...g, likes: newLikes };
            }
            return g;
          }),
        };
      } else if (type === "feedback") {
        currentAppData = {
          ...currentAppData,
          feedbacks: (currentAppData.feedbacks || []).map((f) => {
            if (f.id === id) {
              found = true;
              newLikes = Math.max(0, (Number(f.likes) || 0) + change);
              return { ...f, likes: newLikes };
            }
            return f;
          }),
        };
      } else if (type === "passport-comment") {
        const passports = { ...(currentAppData.passports || {}) };
        for (const charId in passports) {
          const pass = passports[charId];
          if (pass && pass.comments) {
            pass.comments = pass.comments.map((cm: any) => {
              if (cm.id === id) {
                found = true;
                newLikes = Math.max(0, (Number(cm.likes) || 0) + change);
                return { ...cm, likes: newLikes };
              }
              return cm;
            });
          }
        }
        if (found) {
          currentAppData = { ...currentAppData, passports };
        }
      }

      if (found) {
        saveDataToDisk(currentAppData, Date.now());
        console.log(`[LIKE] ${type} (${id || "author"}) likes updated: ${newLikes} (change: ${change > 0 ? "+1" : "-1"})`);
        return res.json({
          success: true,
          type,
          id,
          likes: newLikes,
          data: currentAppData,
          lastModified: serverLastModified,
        });
      }

      return res.status(404).json({ success: false, error: "Không tìm thấy đối tượng để thả tim." });
    } catch (err: any) {
      console.error("[LIKE ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi cập nhật lượt thích." });
    }
  });

  // 2e. Endpoint to add passport comment
  app.post("/api/passport-comment", (req, res) => {
    try {
      const { characterId, userName, avatarIcon, content } = req.body;
      if (!characterId || !userName?.trim() || !content?.trim()) {
        return res.status(400).json({ success: false, error: "Vui lòng nhập đầy đủ tên và nội dung bình luận." });
      }

      const newComment = {
        id: `p-comment-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        characterId,
        userName: userName.trim(),
        avatarIcon: avatarIcon || "🌸",
        content: content.trim(),
        createdAt: new Date().toISOString().split("T")[0],
        likes: 1,
      };

      const passports = { ...(currentAppData.passports || {}) };
      const currentPassport = passports[characterId] || {
        characterId,
        passportNumber: `MT-PASS-${characterId.toUpperCase()}`,
        waypoints: [],
        stamps: [],
        comments: [],
      };

      passports[characterId] = {
        ...currentPassport,
        comments: [newComment, ...(currentPassport.comments || [])],
      };

      currentAppData = {
        ...currentAppData,
        passports,
      };

      saveDataToDisk(currentAppData, Date.now());
      console.log(`[PASSPORT COMMENT] Added for ${characterId} by ${userName}`);

      return res.json({
        success: true,
        data: currentAppData,
        newComment,
        lastModified: serverLastModified,
      });
    } catch (err: any) {
      console.error("[PASSPORT COMMENT ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi lưu bình luận passport." });
    }
  });


  // 2f. AI Character Generation Endpoint (Gemini AI + Rich Procedural Fallback)
  app.post("/api/ai/generate-character", async (req, res) => {
    try {
      const { prompt, category, archetype } = req.body || {};
      const ai = getGenAI();

      const chosenCategory = category || "BL";
      const userConcept = prompt || archetype || "Ma vương cổ trang lãnh đạm bá đạo";

      const sampleImages = [
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop",
      ];
      const randomImg = sampleImages[Math.floor(Math.random() * sampleImages.length)];

      if (ai) {
        try {
          const systemPrompt = `Bạn là biên kịch kỳ cựu cho vũ trụ Roleplay Dark Fantasy "Mộng Tàn (Residues of a Dream)".
Nhiệm vụ: Tạo ra một nhân vật (Character Item) hoàn chỉnh, cực kỳ cuốn hút, độc đáo, văn phong mượt mà, sâu sắc bằng tiếng Việt.
Kèm theo toàn bộ thiết lập Game Profile để nhân vật tham gia ngay vào các minigame (Ngỗng Quán, Trà Đạo, Đố Vui, Thẻ Bài Vận Mệnh) mà KHÔNG cần người tạo phải tự gõ thủ công.

LƯU Ý QUAN TRỌNG:
- Nhân vật là NHÂN VẬT HƯ CẤU trong truyện/roleplay (ví dụ: Dạ Quân, Sylvia, Lãnh Vô Song, Bạch Dạ...).
- TUYỆT ĐỐI KHÔNG xưng nhân vật là "tác giả Mộng Tàn" hay "tôi là tác giả". Tác giả Mộng Tàn là người sáng tạo, còn nhân vật có linh hồn và ngôi xưng riêng (ví dụ: Bản tọa, Ta, Tôi, Huynh, Nàng, Đệ...).
- Preferred recipe id chọn một trong: 'roast-honey-goose', 'hotpot-pepper-goose', 'steamed-lotus-goose', 'herbal-stew-goose', 'wok-chili-goose', 'dream-ember-goose'.

Hãy trả về DUY NHẤT một JSON hợp lệ có cấu trúc sau:
{
  "name": "Tên nhân vật (ví dụ: Lạc Vô Trần · 洛无尘)",
  "category": "${chosenCategory}",
  "tags": ["Tag 1", "Tag 2", "Tag 3", "Tag 4"],
  "tagline": "Khẩu hiệu ngắn gọn, ma mị, đậm chất nhân vật (1 câu)",
  "greetingSnippet": "Lời chào mở đầu khi người chơi bắt đầu roleplay (1-2 câu)",
  "description": "Lore bối cảnh, ngoại hình, tính cách và chỉ dẫn nhập vai chi tiết (150-250 từ)",
  "gameProfile": {
    "preferredRecipeId": "roast-honey-goose",
    "requestDialog": "Lời thoại nhân vật yêu cầu món ăn khi đói trong trò chơi ngỗng quán (đúng tính cách)",
    "successFeedback": "Lời thoại khen ngợi & cảm xúc khi được phục vụ đúng món ăn ngon",
    "failFeedback": "Lời thoại bình phẩm, giận dỗi hoặc chê trách khi món ăn bị cháy/sai công thức",
    "teaLetterTitle": "Tiêu đề phong thư bí mật khi dâng trà",
    "teaLetter": "Nội dung bức thư tâm tình thâm sâu mà nhân vật giấu kín",
    "teaBlessing": "✦ Ban Phước: Tên Lời Chúc Phúc",
    "triviaQuestion": "Một câu hỏi đố vui về nhân vật này",
    "triviaOptions": ["Đáp án 1", "Đáp án 2", "Đáp án 3", "Đáp án 4"],
    "triviaCorrectIndex": 0,
    "triviaExplanation": "Lời giải thích vì sao đáp án đó là đúng",
    "destinyFortune": "Quẻ bói vận mệnh liên kết với nhân vật này",
    "destinyPoem": "Câu thơ 2 câu lục bát hoặc thất ngôn liên quan đến nhân vật"
  }
}`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Ý tưởng hoặc chủ đề mong muốn: "${userConcept}". Thể loại: ${chosenCategory}.`,
            config: {
              systemInstruction: systemPrompt,
              responseMimeType: "application/json",
            },
          });

          const rawText = response.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            const newChar: CharacterItem = {
              id: `char-${Date.now()}`,
              name: parsed.name || "Nhân Vật Mộng Tàn",
              category: (parsed.category as any) || chosenCategory,
              tags: Array.isArray(parsed.tags) ? parsed.tags : ["Mộng Tàn", chosenCategory],
              image: randomImg,
              tagline: parsed.tagline || "Kẻ bước ra từ tro tàn của vạn kiếp mộng ảo...",
              description: parsed.description || "Nhân vật mới được khởi tạo từ ý tưởng mộng cảnh.",
              greetingSnippet: parsed.greetingSnippet || "“Ngươi là ai... cớ sao lại bước vào mộng cảnh của ta?”",
              likes: 0,
              createdAt: new Date().toISOString().split("T")[0],
              featuredInParade: true,
              paradeBadge: "Mới debut! ✦",
              gameProfile: parsed.gameProfile,
            };

            return res.json({
              success: true,
              character: newChar,
              source: "gemini",
            });
          }
        } catch (aiErr) {
          console.warn("[AI ERROR] Gemini generation failed, falling back to procedural engine:", aiErr);
        }
      }

      // Procedural fallback generator (100% reliable, zero downtime)
      const procedurals = [
        {
          name: "Lạc Vô Dạ · 洛无夜",
          category: chosenCategory,
          tags: ["Ma Giới", "Lãnh Đạm", "Chiếm Hữu", "Kiếm Tôn"],
          tagline: "Gươm bén chém đứt luân hồi, chỉ vì một ánh mắt mà nguyện trầm luân.",
          greetingSnippet: "“Cửu Trọng Thiên ngập tràn dối trá, chỉ có bóng tối bên cạnh ta mới là vĩnh hằng. Ngươi... có dám bước tới?”",
          description: "Từng là đệ nhất kiếm tiên của Vân Tiêu Cung, vì bảo vệ người yêu dấu mà rơi vào ma đạo. Toàn thân khoác hắc bào huyền lân, kiếm khí sắc lạnh như băng tuyết ngàn năm nhưng đáy mắt lại ẩn chứa chấp niệm cháy bỏng.",
          gameProfile: {
            preferredRecipeId: "hotpot-pepper-goose",
            requestDialog: "“Hàn khí trong kinh mạch lại trỗi dậy rồi. Làm cho ta một nồi Lẩu Ngỗng Tiêu Đen thật cay nồng để xua tan cái lạnh giá này đi.”",
            successFeedback: "“Vị cay nồng xộc thẳng tâm can... Rất tốt, tay nghề của ngươi quả không uổng công ta ngóng đợi. Lại đây ngồi cạnh ta.”",
            failFeedback: "“Thứ thức ăn nhạt nhẽo khét lẹt này... ngươi muốn kiểm tra giới hạn kiên nhẫn của bản tọa sao?”",
            teaLetterTitle: "Mảnh Lụa Hắc Nguyệt Của Kiếm Tôn",
            teaLetter: "“Trà rất ấm, như hơi thở của ngươi giữa trời đông lạnh buốt. Ta đã đi qua vạn dặm cô độc, hóa ra chỉ để chờ một chén trà này của ngươi.”",
            teaBlessing: "✦ Ban Phước: Kiếm Khí Hộ Thể · Hắc Dạ Tương Tùy",
            triviaQuestion: "Lạc Vô Dạ trước khi nhập ma từng giữ chức vị gì tại Vân Tiêu Cung?",
            triviaOptions: ["Đệ nhất Kiếm Tiên", "Trưởng môn hộ pháp", "Dược sư hoàng thất", "Thần thú bảo hộ"],
            triviaCorrectIndex: 0,
            triviaExplanation: "Lạc Vô Dạ từng là đệ nhất kiếm tiên lừng danh lục giới trước khi buông bỏ tiên vị vì chấp niệm tình cảm.",
            destinyFortune: "Khí thế áp đảo quần hùng, mọi khó khăn trở ngại đều bị chém tan, tài vận hanh thông rạng rỡ.",
            destinyPoem: "Hắc kiếm một vung mây gió chuyển, Hồng trần vạn dặm chỉ vì người."
          }
        },
        {
          name: "Bạch Ly Nguyệt · 白璃月",
          category: chosenCategory,
          tags: ["Hồ Tộc", "Ma Mị", "Dịu Dàng", "Tiên Giới"],
          tagline: "Ngàn năm tu luyện hóa hình người, chỉ đổi lấy một chén rượu giao bôi.",
          greetingSnippet: "“Gió đêm lạnh thế này, người có muốn cùng ta nhấp một chén rượu hoa đào không...?”",
          description: "Cửu vĩ thiên hồ sống ẩn dật trong rừng đào Mộng Tàn. Nụ cười nửa như trêu đùa nửa như chân tình, ánh mắt như làn nước mùa thu khiến bất kỳ ai nhìn vào cũng say đắm.",
          gameProfile: {
            preferredRecipeId: "steamed-lotus-goose",
            requestDialog: "“Ta vừa dạo quanh hồ sen về, bụng đói meo rồi. Làm cho ta món Ngỗng Hấp Lá Sen Gừng Tươi thanh mát nhé?”",
            successFeedback: "“A, hương sen thơm dịu hòa cùng vị thịt ngọt lịm... Ngươi nấu khéo thế này thì hồ ly ta biết làm sao rời xa ngươi được nữa đây?”",
            failFeedback: "“Ôi chao... Vị này cay đắng quá, làm xơ xác cả bộ lông đuôi trắng muốt của ta rồi nè!”",
            teaLetterTitle: "Cánh Hoa Đào Phong Ấn Ký Ức",
            teaLetter: "“Hồ ly sống lâu quá đôi khi quên mất cảm giác ấm áp là gì. Chén trà của người làm tim ta đập rộn ràng như thuở ban sơ.”",
            teaBlessing: "✦ Ban Phước: Linh Hồ Bảo Hộ · Vận Khí Đào Hoa",
            triviaQuestion: "Bạch Ly Nguyệt thuộc chủng tộc nào trong Mộng Tàn hoa viên?",
            triviaOptions: ["Cửu vĩ Thiên Hồ hồ tộc", "Long tộc Biển Đông", "Phượng Hoàng phương Nam", "Nhân tộc phương Bắc"],
            triviaCorrectIndex: 0,
            triviaExplanation: "Bạch Ly Nguyệt là Cửu Vĩ Thiên Hồ ngàn năm tu vi ngụ tại rừng đào Mộng Tàn.",
            destinyFortune: "Duyên phận bất ngờ gõ cửa, đi đâu cũng được quý nhân tương trợ và thương mến.",
            destinyPoem: "Rừng đào hoa nở ngàn năm thắm, Gặp gỡ tương phùng định kiếp duyên."
          }
        }
      ];

      const chosenTemplate = procedurals[Math.floor(Math.random() * procedurals.length)];
      const generatedChar: CharacterItem = {
        id: `char-${Date.now()}`,
        name: chosenTemplate.name,
        category: chosenCategory as any,
        tags: chosenTemplate.tags,
        image: randomImg,
        tagline: chosenTemplate.tagline,
        description: chosenTemplate.description,
        greetingSnippet: chosenTemplate.greetingSnippet,
        likes: 0,
        createdAt: new Date().toISOString().split("T")[0],
        featuredInParade: true,
        paradeBadge: "Mới debut! ✦",
        gameProfile: chosenTemplate.gameProfile,
      };

      return res.json({
        success: true,
        character: generatedChar,
        source: "procedural",
      });
    } catch (err: any) {
      console.error("[AI GENERATE ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi tạo nhân vật AI." });
    }
  });

  // 2g. AI Character Game Profile Enrichment (Fills missing game dialogues & traits for existing/edited chars)
  app.post("/api/ai/enrich-character", async (req, res) => {
    try {
      const { name, category, tags, description, tagline } = req.body || {};
      const ai = getGenAI();

      if (ai && name) {
        try {
          const prompt = `Bạn là biên kịch game roleplay Mộng Tàn. Hãy tự động sinh Game Profile (Khẩu vị nấu ăn ngỗng quán, phản hồi đúng/sai, phong thư trà đạo, đố vui, quẻ bói) cho nhân vật sau:
- Tên: ${name}
- Thể loại: ${category || "BL"}
- Tags: ${Array.isArray(tags) ? tags.join(", ") : tags || ""}
- Khẩu hiệu: ${tagline || ""}
- Mô tả: ${description || ""}

LƯU Ý: Lời thoại phải ĐẬM CHẤT PERSONA CỦA NHÂN VẬT, xưng hô phù hợp, KHÔNG tự nhận là "tác giả Mộng Tàn".
Preferred recipe id chọn 1 trong: 'roast-honey-goose', 'hotpot-pepper-goose', 'steamed-lotus-goose', 'herbal-stew-goose', 'wok-chili-goose', 'dream-ember-goose'.

Trả về DUY NHẤT JSON:
{
  "preferredRecipeId": "roast-honey-goose",
  "requestDialog": "Lời thoại gọi món khi đói",
  "successFeedback": "Lời thoại khi ăn đúng món ngon",
  "failFeedback": "Lời thoại khi ăn món hỏng",
  "teaLetterTitle": "Tiêu đề phong thư dâng trà",
  "teaLetter": "Nội dung phong thư tâm tình",
  "teaBlessing": "✦ Ban Phước: Tên Lời Chúc Phúc",
  "triviaQuestion": "Câu đố về nhân vật",
  "triviaOptions": ["Đáp án 1", "Đáp án 2", "Đáp án 3", "Đáp án 4"],
  "triviaCorrectIndex": 0,
  "triviaExplanation": "Giải thích câu đố",
  "destinyFortune": "Lời giải quẻ bài vận mệnh",
  "destinyPoem": "Hai câu thơ vận mệnh"
}`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
            },
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            return res.json({
              success: true,
              gameProfile: parsed,
              source: "gemini",
            });
          }
        } catch (e) {
          console.warn("[ENRICH AI ERROR] Gemini failed, using rule engine:", e);
        }
      }

      // Rule-based fallback profile
      const charName = name || "Nhân Vật";
      const fallbackProfile: CharacterGameProfile = {
        preferredRecipeId: "dream-ember-goose",
        requestDialog: `“Hôm nay ta muốn nếm thử món Ngỗng Mật Nướng Mộng Tàn da giòn thơm lừng. Hãy chuẩn bị cho ta nhé!”`,
        successFeedback: `“Hương vị này... quả nhiên đúng với tâm ý của ${charName}. Tay nghề nấu nướng của bạn rất đáng khen ngợi.”`,
        failFeedback: `“Món ăn này có chút kỳ lạ... dường như lửa quá tay hoặc nêm nhầm gia vị rồi. Lần sau hãy cẩn thận hơn nhé.”`,
        teaLetterTitle: `Phong Thư Tâm Tình Của ${charName}`,
        teaLetter: `“Cảm ơn bạn đã dành thời gian pha chén trà ấm này cho tôi. Giữa mộng cảnh bao la, được cùng bạn sẻ chia giây phút bình yên là điều vô cùng trân quý.”`,
        teaBlessing: `✦ Ban Phước: Hữu Duyên Tương Phùng · Hảo Cảm +50`,
        triviaQuestion: `Nhân vật ${charName} mang đặc điểm tính cách nổi bật nào sau đây?`,
        triviaOptions: [
          `Đậm chất phong thái ${category || "Roleplay"} quyến rũ`,
          "Thích một mình trong hang động",
          "Chỉ ăn chay trường",
          "Không bao giờ xuất hiện dưới trăng"
        ],
        triviaCorrectIndex: 0,
        triviaExplanation: `${charName} là nhân vật mang đậm dấu ấn đặc trưng của thế giới Mộng Tàn.`,
        destinyFortune: `Vận thế sáng tỏ như trăng rằm, quý nhân xuất hiện giúp đỡ trên mọi nẻo đường.`,
        destinyPoem: `Mộng cảnh tương phùng duyên bất tận, Hoa viên tri kỷ ấm lòng nhau.`
      };

      return res.json({
        success: true,
        gameProfile: fallbackProfile,
        source: "procedural",
      });
    } catch (err: any) {
      console.error("[AI ENRICH ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi tạo hồ sơ game AI." });
    }
  });


  // 2h. AI Character Interactive Chat & Commentary ("Bình Phẩm Cảm Ơn")
  app.post("/api/ai/character-chat", async (req, res) => {
    try {
      const { character, message, history = [], mode = "chat" } = req.body || {};
      const ai = getGenAI();

      const charName = character?.name || "Nhân Vật Mộng Tàn";
      const charCategory = character?.category || "BL";
      const charTags = Array.isArray(character?.tags) ? character.tags.join(", ") : (character?.tags || "");
      const charDesc = character?.description || "";
      const charTagline = character?.tagline || "";
      const greetingSnippet = character?.greetingSnippet || "";

      if (ai && message) {
        try {
          let systemInstruction = `Bạn là nhân vật "${charName}" trong vũ trụ Dark Fantasy Roleplay Mộng Tàn (Residues of a Dream).
THIẾT LẬP NHÂN VẬT:
- Thể loại: ${charCategory}
- Danh hiệu / Khẩu hiệu: ${charTagline}
- Tags tính cách: ${charTags}
- Bối cảnh & Chi tiết Lore: ${charDesc}
- Lời mở đầu tiêu biểu: ${greetingSnippet}

QUY TẮC NHẬP VAI BẮT BUỘC:
1. Bạn PHẢI nhập vai 100% đúng ngôi xưng, ngữ điệu, thần thái, tâm lý của ${charName}. TUYỆT ĐỐI KHÔNG xưng là AI hay "tác giả".
2. Tùy theo tính cách (lãnh đạm, chiếm hữu, ma mị, dịu dàng, kiêu hãnh...), hãy xưng hô chuẩn mực (Bản tọa, Ta - ngươi, Tôi - em, Huynh - đệ...).
3. `;

          if (mode === "commentary") {
            systemInstruction += `NGƯỜI DÙNG YÊU CẦU "BÌNH PHẨM & TRI ÂN CẢM ƠN":
Hãy nói một tràng tâm tình sâu lắng, bình phẩm về hành trình của người chơi/lữ khách khi ghé thăm thế giới Mộng Tàn, gửi lời cảm ơn và tri ân chân thành nhưng đúng chất nhân vật, cùng một lời hứa hẹn hoặc chúc phúc thời không.`;
          } else {
            systemInstruction += `Hãy trả lời tin nhắn của người dùng một cách sinh động, cuốn hút, giàu cảm xúc, có biểu cảm hành động trong dấu ngoặc sao (*...*). Độ dài khoảng 2-4 câu hoặc 1 đoạn hội thoại chất lượng cao.`;
          }

          // Format previous chat history
          const formattedContents = [
            ...(Array.isArray(history) ? history.slice(-6).map((h: any) => ({
              role: h.sender === 'user' ? 'user' : 'model',
              parts: [{ text: h.text || '' }]
            })) : []),
            { role: 'user', parts: [{ text: message }] }
          ];

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: formattedContents as any,
            config: {
              systemInstruction,
              temperature: 0.85,
            },
          });

          const replyText = response.text || "";
          if (replyText) {
            return res.json({
              success: true,
              reply: replyText.trim(),
              source: "gemini",
            });
          }
        } catch (aiErr) {
          console.warn("[AI CHAT ERROR] Gemini call failed, using procedural reply:", aiErr);
        }
      }

      // Procedural fallback response
      let fallbackReply = `*Khẽ nghiêng đầu nhìn bạn, ánh mắt ẩn hiện ý cười ma mị* “Ngươi tìm đến ta giữa mộng cảnh này sao? Lời nói của ngươi ta đã nghe rõ rồi. Cảm ơn ngươi đã luôn dành sự quan tâm cho ta giữa vạn dặm hồng trần.”`;
      if (mode === "commentary") {
        fallbackReply = `*Đặt nhẹ chén trà xuống bàn, giọng nói trầm ấm mà sâu lắng* “Nhìn thấy ngươi cất công bước qua bao chặng đường thời không để đến đây, tâm can ta không khỏi rung động. Cảm ơn ngươi vì đã lắng nghe câu chuyện của ta, khắc ghi từng dấu vết trong cuốn hộ chiếu mộng ảo này. Nguyện cho bước chân ngươi ở trần gian hay dị giới đều bình an, và xin đừng quên... ta vẫn luôn ở đây đợi ngươi.”`;
      } else if (message.toLowerCase().includes("chào") || message.toLowerCase().includes("hello")) {
        fallbackReply = `*Thong thả nhấp một ngụm trà tuyết, ánh mắt nhìn thẳng vào ngươi* “Ngươi đã đến rồi sao? Ta cứ ngỡ gió lạnh ngoài kia đã ngăn bước chân ngươi. Lại đây ngồi xuống đi.”`;
      } else if (message.toLowerCase().includes("yêu") || message.toLowerCase().includes("thích")) {
        fallbackReply = `*Khóe môi khẽ cong lên một nụ cười đầy thâm ý* “Nói những lời ngọt ngào này với ta... ngươi có biết bản tọa một khi đã nắm giữ thứ gì trong tay thì tuyệt đối không bao giờ buông ra không?”`;
      }

      return res.json({
        success: true,
        reply: fallbackReply,
        source: "procedural",
      });
    } catch (err: any) {
      console.error("[CHARACTER CHAT ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi trò chuyện cùng nhân vật." });
    }
  });

  // 2i. AI Character Destiny Divination & Fortune Telling ("Gieo Quẻ Vận Mệnh")
  app.post("/api/ai/character-divination", async (req, res) => {
    try {
      const { character, topic = "Vận mệnh & Tình duyên", userWish = "" } = req.body || {};
      const ai = getGenAI();

      const charName = character?.name || "Nhân Vật Mộng Tàn";
      const charCategory = character?.category || "BL";
      const charTags = Array.isArray(character?.tags) ? character.tags.join(", ") : (character?.tags || "");
      const charDesc = character?.description || "";

      if (ai) {
        try {
          const prompt = `Bạn là nhân vật "${charName}" (${charCategory}, ${charTags}) trong vũ trụ Dark Fantasy Mộng Tàn.
Bạn đang thực hiện nghi thức GIEO QUẺ VẬN MỆNH / XIN XĂM THỜI KHÔNG cho lữ khách.
Chủ đề xem quẻ: "${topic}". Tâm nguyện của lữ khách: "${userWish || "Cầu bình an, duyên phận và tài lộc"}".

Hãy nhập vai "${charName}" gieo một quẻ bói cực kỳ huyền bí, sâu sắc, văn phong cổ phong/hiện đại dark fantasy mượt mà bằng tiếng Việt.
Trả về DUY NHẤT một JSON hợp lệ:
{
  "lotNumber": 68,
  "lotName": "Tên quẻ (ví dụ: Quẻ Số 18 · Cửu U Huyết Nguyệt / Quẻ Số 7 · Đào Hoa Hồng Trần / Quẻ Số 99 · Tiên Ma Tương Phùng)",
  "lotLevel": "Thượng Thượng Cát | Thượng Cát | Trung Cát | Cát Hanh",
  "poem": "Bài thơ 4 câu (thất ngôn hoặc lục bát) mang ý nghĩa quẻ bói",
  "interpretation": "Lời luận giải chi tiết về tình cảm, vận thế, thử thách và cơ duyên của người xem (80-120 từ)",
  "advice": "Lời nhắn nhủ, căn dặn chân tình từ chính nhân vật ${charName} (đúng tính cách)",
  "tokenName": "Tên vật phẩm/pháp bảo hộ mệnh nhân vật ban tặng (ví dụ: Chuỗi Vòng Hắc Lân Nguyệt / Mảnh Ngọc Phù Bình An)",
  "tokenIcon": "🔮 | 🪶 | 🌸 | 🌙 | 🗡️ | 🏮 | 📜 | 💎",
  "blessing": "✦ Lời chúc phúc ấn định: Câu chúc cô đọng 1 dòng"
}`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
            },
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            return res.json({
              success: true,
              divination: parsed,
              source: "gemini",
            });
          }
        } catch (aiErr) {
          console.warn("[DIVINATION AI ERROR] Gemini failed, using procedural fortune lot:", aiErr);
        }
      }

      // Procedural Divination Lots
      const proceduralLots = [
        {
          lotNumber: Math.floor(Math.random() * 88) + 11,
          lotName: `Quẻ Số ${Math.floor(Math.random() * 88) + 11} · Hồng Trần Hữu Nguyện`,
          lotLevel: "Thượng Thượng Cát ✦",
          poem: "Sương mù tan biến lộ vầng trăng,\nTri kỷ tương phùng dạ cố nhân.\nVạn dặm non sông duyên tiền định,\nMộng tàn hoa nở rạng thanh tân.",
          interpretation: "Quẻ này báo hiệu thời vận của bạn đang chuyển biến vô cùng tốt đẹp. Những vướng mắc trong lòng bấy lâu sẽ sớm tìm được lối thoát, người tri kỷ hữu duyên sắp xuất hiện bên cạnh bạn.",
          advice: `“Đừng ngần ngại bước tiếp về phía trước. ${charName} ta sẽ dõi theo và phù hộ cho mọi quyết định can đảm của ngươi.”`,
          tokenName: "Ngọc Bội Huyết Nguyệt Mộng Tàn",
          tokenIcon: "🌙",
          blessing: "✦ Ban Phước: Vạn Sự Cát Tường · Duyên Định Trăm Năm"
        },
        {
          lotNumber: 77,
          lotName: "Quẻ Số 77 · Kiếm Khí Phá Vân",
          lotLevel: "Thượng Cát ✦",
          poem: "Kiếm sáng vung lên dẹp khói mù,\nGian nan thử thách định trượng phu.\nTrời đông lạnh giá ươm mầm biếc,\nXuân đến muôn hoa thắm cửa nhà.",
          interpretation: "Vận thế có thử thách nhưng đều là bước đệm rèn giũa để bạn đạt được thành tựu rực rỡ hơn. Tiền tài và công việc sẽ có quý nhân chỉ đường dẫn lối.",
          advice: `“Giữ vững tâm ý, những kẻ muốn cản đường ngươi hãy để kiếm khí của ta quét sạch giúp ngươi.”`,
          tokenName: "Huyền Phù Bảo Mệnh Thời Không",
          tokenIcon: "🗡️",
          blessing: "✦ Ban Phước: Khí Phách Hiên Ngang · Hanh Thông Mọi Nẻo"
        }
      ];

      const selectedLot = proceduralLots[Math.floor(Math.random() * proceduralLots.length)];
      return res.json({
        success: true,
        divination: selectedLot,
        source: "procedural",
      });
    } catch (err: any) {
      console.error("[DIVINATION ERROR]:", err);
      return res.status(500).json({ success: false, error: err?.message || "Lỗi gieo quẻ AI." });
    }
  });


  // 3. Reset to default initial data if requested
  app.post("/api/reset", (req, res) => {
    saveDataToDisk(INITIAL_DATA, Date.now());
    return res.json({
      success: true,
      message: "Đã khôi phục dữ liệu mặc định!",
      data: currentAppData,
      lastModified: serverLastModified,
    });
  });

  // 4. Download raw backup
  app.get("/api/backup", (req, res) => {
    res.setHeader("Content-Disposition", `attachment; filename=mongtan_appstate_${Date.now()}.json`);
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify(currentAppData, null, 2));
  });

  // Vite middleware for development vs Static files for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mộng Tàn Sync Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
