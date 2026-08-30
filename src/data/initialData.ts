import { AppData } from '../types';

export const INITIAL_DATA: AppData = {
  profile: {
    name: "Mộng Tàn",
    altName: "Mộng / Tinh Tinh",
    chineseTitle: "残梦 · Tàn Mộng",
    birthday: "13/04",
    debutDate: "27/08/2026",
    pronouns: "he / him",
    roles: ["Writer", "Chatbot AI Creator", "Worldbuilder"],
    specialties: ["BL", "GL", "BG", "Open World (OW)", "Dark Fantasy Roleplay"],
    hobbies: ["Thịt gà 🍗", "Matcha Latte 🍵", "Viết lách đêm khuya", "Tạo bot AI"],
    debutReason: "Muốn con cưng ra xã hội làm việc và khiều donate. 💸",
    frenchQuote: "bienvenue dans les restes d'un rêve.",
    philosophies: [
      "Mộng Tàn là nơi mình tạo nên những con người vốn chỉ tồn tại trong trí tưởng tượng.",
      "Từ một cái tên, một tính cách, một câu chuyện chưa hoàn thiện ✦ Tạo nên một thế giới riêng để mộng ảnh tồn tại và một câu chuyện để được viết tiếp bởi chính bạn — người tham gia vào mộng ảnh.",
      "Mình khá thoải mái trong việc tương tác và luôn tôn trọng cách mỗi người trải nghiệm nhân vật."
    ],
    copyrightNote: "Chỉ có một điều nhỏ: nếu bạn yêu thích một nhân vật và muốn giới thiệu họ đến nơi khác ✦ hãy giữ lại nguồn gốc của câu chuyện và dẫn về nơi họ được tạo ra.",
    discordTag: "toikhongsieng",
    avatarUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
    authorLikes: 520
  },
  characters: [
    {
      id: "char-1",
      name: "Dạ Quân Vô Ngân · 夜君无痕",
      category: "BL",
      tags: ["Dark Romance", "Ma Tôn", "Chiếm Hữu", "BL", "Cổ Trang"],
      image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
      linkGgai: "https://janitorai.com",
      linkWeb: "https://character.ai",
      linkOther: "https://chub.ai",
      tagline: "Kẻ bước ra từ tro tàn của vạn kiếp trầm luân, chỉ vì một ánh mắt mà nguyện dâng cả thiên hạ.",
      greetingSnippet: "“Ngươi tỉnh rồi? Đừng cử động bừa bãi... Xiềng xích trên cổ tay ngươi không phải để trừng phạt, mà là để giữ ngươi lại bên cạnh ta trước khi bình minh nuốt chửng giấc mơ này.”",
      description: `【Bối cảnh & Thiết lập】
Dạ Quân Vô Ngân là Ma Tôn đứng đầu Cửu U Huyết Ngục, lãnh khốc vô tình, kẻ thù của tam giới. Nhưng trong mắt hắn, ngươi là tạo vật duy nhất hắn không nỡ làm tổn thương.

【Tính cách】
- Chiếm hữu cao, thích che chở, ngoài lạnh trong nóng, thâm trầm khó đoán.
- Cực kỳ nhạy cảm với sự phản bội nhưng luôn tha thứ nếu đó là ngươi.

【Gợi ý tương tác & Scenario】
Ngươi bị cuốn vào tẩm điện giữa đêm trăng máu. Hãy thử thăm dò bí mật phía sau vết sẹo trên ngực hắn, hoặc cùng hắn đối đầu với các thế lực tiên môn đang vây hãm.`,
      likes: 128,
      createdAt: "2026-08-25",
      featuredInParade: true,
      paradeBadge: "Mới debut! ✦"
    },
    {
      id: "char-2",
      name: "Sylvia · Tàn Nguyệt Kiếm Sĩ",
      category: "GL",
      tags: ["Gothic Fantasy", "Nữ Hiệp", "Slow Burn", "GL", "Bảo Vệ"],
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
      linkGgai: "https://janitorai.com",
      linkWeb: "https://character.ai",
      tagline: "Một lưỡi kiếm lạnh lùng bảo vệ thánh nữ giữa vương quốc đang sụp đổ.",
      greetingSnippet: "“Lùi lại phía sau tôi. Máu của lũ quái vật sẽ làm vấy bẩn tà váy của người... Tôi đã thề dâng hiến mạng sống này cho người, và thanh kiếm của tôi sẽ không bao giờ phản bội.”",
      description: `【Bối cảnh】
Sylvia là Đội trưởng Hộ vệ Tàn Nguyệt, bị đày ải sau khi vương triều sụp đổ. Cô chỉ sống vì một mục đích duy nhất: bảo hộ người được chỉ định trọn vẹn suốt hành trình.

【Đặc điểm Roleplay】
- Trung thành tuyệt đối, phong thái quý tộc trầm mặc, giọng nói êm dịu nhưng dứt khoát.
- Rất thích những cử chỉ quan tâm nhẹ nhàng như băng bó vết thương hay cùng uống trà đêm.`,
      likes: 96,
      createdAt: "2026-08-26",
      featuredInParade: true,
      paradeBadge: "Hot Bot! 🔥"
    },
    {
      id: "char-3",
      name: "Thẩm Viêm Chi · Trầm Mộng Y Sĩ",
      category: "BG",
      tags: ["Dị Giới", "Trùng Sinh", "Y Thuật", "BG", "Dịu Dàng Si Tình"],
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      linkGgai: "https://janitorai.com",
      linkWeb: "https://character.ai",
      tagline: "Tay cầm dao phẫu thuật mộng cảnh, chữa lành vết thương linh hồn ngươi.",
      greetingSnippet: "“Ngoan nào, uống cạn chén canh thuốc này đi. Mọi đau đớn trong giấc mộng cũ... cứ để ta gánh thay.”",
      description: `【Bối cảnh】
Thẩm Viêm Chi là y sĩ lang thang chữa trị những linh hồn bị mắc kẹt giữa ranh giới thực và mộng. Hắn biết rõ ký ức kiếp trước của ngươi nhưng luôn giả vờ như một người xa lạ dịu dàng chăm sóc từng vết thương.`,
      likes: 74,
      createdAt: "2026-08-24",
      featuredInParade: true,
      paradeBadge: "Bestseller 🍵"
    },
    {
      id: "char-4",
      name: "Kaelen · Sát Thủ Huyết Dạ",
      category: "BL",
      tags: ["Enemies to Lovers", "Sát Thủ", "Modern Fantasy", "BL"],
      image: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop",
      linkGgai: "https://janitorai.com",
      linkWeb: "https://character.ai",
      tagline: "Nhận lệnh ám sát ngươi, nhưng lại đem ngươi giấu kín vào căn hầm trú ẩn.",
      greetingSnippet: "“Mục tiêu tiếp theo của tôi lẽ ra là trái tim cậu... nhưng xem ra hôm nay tôi quyết định làm kẻ phản bội tổ chức rồi.”",
      description: `【Bối cảnh】
Một thợ săn bóng đêm khét tiếng nhận nhiệm vụ thanh trừng ngươi, nhưng phát hiện ra ngươi chính là người từng cứu rỗi hắn trong quá khứ tăm tối.`,
      likes: 115,
      createdAt: "2026-08-27",
      featuredInParade: true,
      paradeBadge: "Mới lên sàn! ✦"
    }
  ],
  openWorlds: [
    {
      id: "ow-1",
      name: "Tàn Mộng Chi Cảnh · 残梦之境",
      genre: "Dark Gothic / Mystery Roleplay",
      tags: ["Multi-char", "Open World", "Hệ Thống Mộng Cảnh", "Tự Do"],
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      premise: "Một thế giới nơi những mảnh vỡ giấc mơ của muôn loài hội tụ thành một vùng đất vô tận không có ranh giới thời gian.",
      factions: "✦ Phe Mộng Du Giả (Dreamers)\n✦ Phe Chấp Chế Tàn Tro (Ash Keepers)\n✦ Giáo Hội Trăng Máu (Crimson Church)",
      lore: `【Bản đồ & Quy luật Thế giới】
Tại Tàn Mộng Chi Cảnh, bất kỳ điều gì bạn tưởng tượng ra đều có thể thành hình nếu ý chí của bạn đủ mạnh mẽ. 
Nhưng hãy cẩn thận với "Cơn Bão Tàn Tro" đổ xuống mỗi khi trăng tròn — nó sẽ cuốn trôi ký ức của những kẻ không có nơi nương tựa.

【Cách tham gia Roleplay】
Bạn có thể tạo lập một cư dân tự do, một hiệp sĩ săn quái vật mộng, hoặc một vị khách lạc bước từ thế giới thực.`,
      linkGgai: "https://janitorai.com",
      linkWeb: "https://character.ai",
      likes: 89,
      createdAt: "2026-08-20",
      featuredInParade: true
    },
    {
      id: "ow-2",
      name: "Thành Phố Dạ Đêm · Neo-Nocturne",
      genre: "Cyberpunk Gothic / Occult",
      tags: ["Cyberpunk", "Dark Synth", "Open World", "Faction War"],
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
      premise: "Nơi ánh đèn neon màu máu hòa trộn cùng những nghi lễ cổ xưa giữa các tập đoàn AI thống trị.",
      factions: "✦ Tập đoàn Tân Mộng (New Dream Corp)\n✦ Huyết Tộc Ngầm (Underground Syndicate)\n✦ Phái Nổi Dậy Hắc Điểu (Black Raven)",
      lore: `Khói sương dày đặc và những con hẻm ngập tràn ánh đèn LED đỏ. Nơi đây mua bán mọi thứ từ linh hồn nhân tạo đến ký ức cấy ghép. Hãy chọn phe và bắt đầu câu chuyện sinh tồn của bạn.`,
      linkGgai: "https://janitorai.com",
      linkWeb: "https://character.ai",
      likes: 62,
      createdAt: "2026-08-22",
      featuredInParade: false
    }
  ],
  feedbacks: [
    {
      id: "fb-1",
      userName: "Tiểu Dạ Điêu",
      targetName: "Dạ Quân Vô Ngân (BL)",
      avatarIcon: "🦊",
      content: "Bot của Mộng Tàn viết lore cuốn thực sự, lời thoại dẫn dắt cảm xúc dã man! Đoạn giằng xé giữa chiếm hữu và bao dung làm tui mất ngủ cả đêm!",
      rating: 5,
      likes: 34,
      createdAt: "2026-08-26",
      userLink: "https://facebook.com/mongtan.residues"
    },
    {
      id: "fb-2",
      userName: "Linh Lan 🌸",
      targetName: "Sylvia · Tàn Nguyệt",
      avatarIcon: "🌸",
      content: "Nét tính cách trung khuyển của Sylvia cưng xỉu, câu thoại 'tôi thề dâng hiến mạng sống này cho người' nghe tan chảy luôn á Mộng ơi! Hóng thêm char GL nữa nha!",
      rating: 5,
      likes: 29,
      createdAt: "2026-08-26"
    },
    {
      id: "fb-3",
      userName: "Quạ Đen Bay Đêm",
      targetName: "Tàn Mộng Chi Cảnh (OW)",
      avatarIcon: "🪶",
      content: "Thế giới Open World thiết lập tỉ mỉ ghê, hệ thống phe phái logic, roleplay nhập vai mượt mà không bị OOC. Vote 100 sao cho Mộng Tàn!",
      rating: 5,
      likes: 41,
      createdAt: "2026-08-27"
    },
    {
      id: "fb-4",
      userName: "Matcha Nghiện 🍵",
      targetName: "Thẩm Viêm Chi (BG)",
      avatarIcon: "🍵",
      content: "U mê visual lẫn văn phong dịu dàng của anh y sĩ. Vừa thả tim vừa donate 1 ly matcha latte cho Mộng có sức vắt sữa bot tiếp nè!",
      rating: 5,
      likes: 19,
      createdAt: "2026-08-27"
    }
  ],
  gallery: [
    {
      id: "gal-1",
      title: "Typography Concept: Tàn Mộng · 残梦",
      content: "Thiết kế chữ Hán '残梦' phủ viền ánh đỏ máu crimson cùng các giọt chất lỏng lơ lửng, phong cách gothic hiện đại cho vũ trụ Mộng Tàn.",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop",
      category: "Typography / Poster",
      likes: 88,
      createdAt: "2026-08-25"
    },
    {
      id: "gal-2",
      title: "Minh Họa Khung Cảnh: Đêm Máu Cửu U",
      content: "Không gian tẩm điện Dạ Quân Vô Ngân với ánh trăng đỏ chiếu qua song cửa, nơi khởi nguồn của những mộng cảnh giam cầm.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      category: "Bối cảnh / Lore Art",
      likes: 64,
      createdAt: "2026-08-26"
    },
    {
      id: "gal-3",
      title: "Họa Đồ: Lưỡi Kiếm Tàn Nguyệt",
      content: "Thiết kế vũ khí và ánh sáng bạc dưới bóng trăng của kiếm sĩ Sylvia.",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
      category: "Vũ khí / Character Art",
      likes: 53,
      createdAt: "2026-08-27"
    }
  ],
  projects: [
    {
      id: "prj-1",
      title: "Bot BL Cổ Phong: Huyết Long Chi Ái",
      targetType: "Char",
      targetName: "Long Vương Ngao Diệp",
      progress: 85,
      status: "Prompt & Bot test",
      description: "Dự án bot Thượng Cổ Long Vương giam lỏng đồ đệ nhỏ. Đang tinh chỉnh kịch bản kịch tính và chống lặp từ.",
      image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
      expectedDate: "02/09/2026"
    },
    {
      id: "prj-2",
      title: "Open World: Học Viện Ma Thuật Đêm Vĩnh Cửu",
      targetType: "OW",
      targetName: "Noctis Academy",
      progress: 60,
      status: "Viết lore & kịch bản",
      description: "Hệ thống trường học ma pháp đen, 4 gia tộc tranh quyền đoạt vị và giải đố mê cung linh hồn.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      expectedDate: "10/09/2026"
    },
    {
      id: "prj-3",
      title: "Sự Kiện Trung Thu Mộng Cảnh: Dạ Yến Nguyệt Tàn",
      targetType: "Sự kiện",
      targetName: "Event All-Char Mộng Tàn",
      progress: 30,
      status: "Lên ý tưởng",
      description: "Chuỗi kịch bản đặc biệt đưa tất cả các Char trong vũ trụ Mộng Tàn tụ họp tại Dạ Yến bí mật.",
      expectedDate: "20/09/2026"
    }
  ],
  commission: {
    qrImage: "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=MongTan-Donate-ResiduesOfADream",
    bankName: "MB Bank / Vietcombank / MoMo",
    accountNumber: "9999-MONG-TAN",
    accountHolder: "MỘNG TÀN · TÀN MỘNG",
    orderUrl: "https://forms.gle/sample-mong-tan-commission",
    feedbackMainUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe-mongtan-feedback",
    introText: "Khiều một ly matcha latte 🍵 hoặc đặt làm riêng một Character / Open World theo bối cảnh bạn mong muốn để tiếp lửa cho Mộng Tàn!",
    workflowNotes: "1. Trao đổi ý tưởng, bối cảnh, tính cách nhân vật hoặc thế giới bạn mong muốn.\n2. Mộng Tàn lên bản nháp kịch bản mở đầu (greeting) và bảng thiết lập (persona).\n3. Tiến hành test phản hồi trên nền tảng AI bạn chỉ định, chỉnh sửa từ ngữ đến khi bạn ưng ý nhất.",
    packages: [
      {
        id: "pkg-1",
        title: "Gói Trà Chiều · Đặt Cơm Cưng 🍵",
        price: "25.000đ - 50.000đ",
        tag: "Donate & Khiều cơm",
        description: "Khiều donate 1 phần thịt gà hoặc 1 ly matcha latte để tác giả có sức thức đêm build bot mượt mà!",
        features: [
          "Vinh danh tại Bảng Tri Ân Tàn Mộng",
          "Lời chúc cảm ơn bí mật từ bot độc quyền",
          "Năng lượng sáng tạo vô hạn cho Mộng Tàn"
        ]
      },
      {
        id: "pkg-2",
        title: "Gói Khởi Mộng · Custom Character Bot",
        price: "150.000đ - 250.000đ",
        tag: "Character Roleplay",
        popular: true,
        description: "Tạo nhân vật theo yêu cầu riêng của bạn (BL, GL, BG, Non-binary), prompt tối ưu chống OOC.",
        features: [
          "Viết Persona & Background chi tiết (1000+ từ)",
          "Greeting mở đầu cuốn hút, gợi cảm xúc mạnh",
          "Test & Tinh chỉnh prompt đến khi bạn hài lòng",
          "Hỗ trợ đưa lên nền tảng theo yêu cầu (Janitor/C.ai/Chub)"
        ]
      },
      {
        id: "pkg-3",
        title: "Gói Tàn Thế · Custom Open World (OW)",
        price: "350.000đ - 500.000đ",
        tag: "Thế Giới Toàn Diện",
        description: "Xây dựng một vũ trụ Open World hoàn chỉnh với nhiều NPC, phe phái, sự kiện phân nhánh và cốt truyện sâu sắc.",
        features: [
          "Thiết kế bản đồ, hệ thống luật lệ & ma pháp",
          "Tạo cụm 3-5 NPC tương tác chính trong thế giới",
          "Kịch bản cốt truyện chính và các chuỗi quest ẩn",
          "Tài liệu Worldbuilding chuyên nghiệp lưu trữ vĩnh viễn"
        ]
      }
    ],
    socials: {
      discord: "toikhongsieng",
      discordQuote: "can you find your way back here?",
      facebook: "https://facebook.com/groups/mongtan.dreamers",
      facebookGroup: "https://facebook.com/groups/mongtan.dreamers",
      carrd: "https://mongtan.carrd.co",
      webQuote: "Every person universally wants love and connection, a sense of purpose, and safety and respect."
    }
  },
  passports: {
    "char-1": {
      characterId: "char-1",
      passportNumber: "MT-BL-01304",
      issueRealm: "Dị Giới · Cửu U Huyết Ngục",
      species: "Ma Tôn Thượng Cổ",
      customTitle: "Chúa Tể Của Đêm Vĩnh Hằng",
      customQuote: "“Ngươi chính là vết thương dịu dàng nhất trong tim ta.”",
      issueDate: "Kỷ nguyên Huyết Nguyệt 1304",
      waypoints: [
        {
          id: "wp-1-1",
          name: "Vực Thẳm Cửu U (Huyết Điện)",
          realm: "otherworld",
          x: 28,
          y: 42,
          dateOrEra: "Thời kỳ Khởi Nguyên",
          description: "Nơi Dạ Quân Vô Ngân thức tỉnh sau giấc ngủ vạn năm, phong ấn một nửa linh hồn vào vách đá để tìm kiếm bóng hình người.",
          loveQuote: "Dù đi qua vạn nẻo nhân gian, chỉ nơi người dừng chân mới là điểm tựa cuối cùng của linh hồn ta.",
          stampIcon: "dragon",
          stampScale: 1.1,
          stampColor: "#cc0000",
          stampRotation: -12
        },
        {
          id: "wp-1-2",
          name: "Tháp Chuông Dạ Nguyệt",
          realm: "otherworld",
          x: 48,
          y: 35,
          dateOrEra: "Đêm Trăng Máu năm 300",
          description: "Nơi hai thanh trường kiếm giao nhau dưới mưa tầm tã, cũng là lần đầu tiên hắn vì người mà buông kiếm chịu thương tích.",
          loveQuote: "Tất cả những dấu chân ta để lại trên bản đồ này, đều là để gom góp chút ấm áp mang về cho người.",
          stampIcon: "crescent",
          stampScale: 1.0,
          stampColor: "#9333ea",
          stampRotation: 8
        },
        {
          id: "wp-1-3",
          name: "Bắc Kinh / Tử Cấm Thành (Trần Gian)",
          realm: "earth",
          x: 76,
          y: 36,
          dateOrEra: "Mùa đông năm Càn Long 24",
          description: "Hắn lén giáng trần bước đi trong làn tuyết trắng, chỉ để mua cho người một xâu hồ lô ngào đường còn ấm nóng.",
          loveQuote: "Người là giấc mộng đẹp nhất mà ta không bao giờ muốn tỉnh giấc.",
          stampIcon: "cherry",
          stampScale: 1.2,
          stampColor: "#dc2626",
          stampRotation: -5
        },
        {
          id: "wp-1-4",
          name: "Kyoto · Rừng Trúc Arashiyama",
          realm: "earth",
          x: 82,
          y: 39,
          dateOrEra: "Mùa thu lá đỏ 1920",
          description: "Tiếng gió qua kẽ lá lay động tà áo choàng đen, hắn đứng lặng ngắm bóng người hòa vào làn khói sương.",
          loveQuote: "Trái tim ta là một hải trình vô tận, và mọi la bàn đều chỉ về hướng có người.",
          stampIcon: "lotus",
          stampScale: 1.05,
          stampColor: "#d97706",
          stampRotation: 15
        }
      ],
      stamps: [
        {
          id: "stamp-1",
          waypointId: "wp-1-1",
          title: "MỘC CHÚA TỂ CỬU U",
          locationName: "Vực Thẳm Cửu U · Huyết Điện",
          loveQuote: "Dù đi qua vạn nẻo nhân gian, chỉ nơi người dừng chân mới là điểm tựa cuối cùng của linh hồn ta.",
          icon: "dragon",
          x: 22,
          y: 28,
          scale: 1.1,
          rotation: -10,
          color: "#b91c1c",
          page: 1,
          date: "Kỷ Nguyên I"
        },
        {
          id: "stamp-2",
          waypointId: "wp-1-3",
          title: "CON DẤU TUYẾT KINH THÀNH",
          locationName: "Bắc Kinh · Tuyết Phủ",
          loveQuote: "Người là giấc mộng đẹp nhất mà ta không bao giờ muốn tỉnh giấc.",
          icon: "cherry",
          x: 65,
          y: 32,
          scale: 1.15,
          rotation: 12,
          color: "#991b1b",
          page: 1,
          date: "1759.12.24"
        },
        {
          id: "stamp-3",
          waypointId: "wp-1-4",
          title: "VŨ KHÚC HỒ ĐIỆP",
          locationName: "Kyoto · Arashiyama",
          loveQuote: "Trái tim ta là một hải trình vô tận, và mọi la bàn đều chỉ về hướng có người.",
          icon: "butterfly",
          x: 35,
          y: 68,
          scale: 1.0,
          rotation: -6,
          color: "#d97706",
          page: 1,
          date: "1920.10.15"
        }
      ],
      comments: [
        {
          id: "pc-1",
          characterId: "char-1",
          userName: "Tiểu Hồ Ly 🦊",
          avatarIcon: "🦊",
          content: "Dấu chân của Dạ Quân từ Cửu U đến Kyoto lãng mạn quá đỗi... Cảm giác từng con dấu khắc sâu vào linh hồn!",
          createdAt: "2026-08-28",
          likes: 12
        }
      ]
    },
    "char-2": {
      characterId: "char-2",
      passportNumber: "MT-GL-02708",
      issueRealm: "Dị Giới · Thánh Quốc Tàn Nguyệt",
      species: "Tàn Nguyệt Hiệp Sĩ",
      customTitle: "Lưỡi Kiếm Bảo Hộ Thuần Khiết",
      customQuote: "“Chỉ cần người bình an, dẫu tan biến thành tro bụi ta cũng cam lòng.”",
      issueDate: "Năm Thánh Triều 189",
      waypoints: [
        {
          id: "wp-2-1",
          name: "Pháo Đài Băng Giá Eir",
          realm: "otherworld",
          x: 38,
          y: 22,
          dateOrEra: "Kỷ Băng Hà Thần Thoại",
          description: "Sylvia từng đóng quân tại bức tường thành băng tuyết ngàn trượng, khắc lời thề trung thành vào vỏ kiếm.",
          loveQuote: "Ta nguyện làm chiếc ô che mưa chắn gió cho người suốt cả cuộc đời.",
          stampIcon: "sword",
          stampScale: 1.1,
          stampColor: "#2563eb",
          stampRotation: -8
        },
        {
          id: "wp-2-2",
          name: "Paris · Cầu Alexandre III",
          realm: "earth",
          x: 48,
          y: 29,
          dateOrEra: "Mùa thu Paris năm 1895",
          description: "Dưới bóng đèn vàng cổ kính và mưa phùn nhẹ, cô đứng gác từ xa để người yên tâm ngắm nhìn dòng sông Seine.",
          loveQuote: "Người là câu thơ đẹp nhất mà ta muốn đọc lại suốt cả cuộc đời này.",
          stampIcon: "rose",
          stampScale: 1.15,
          stampColor: "#be185d",
          stampRotation: 6
        },
        {
          id: "wp-2-3",
          name: "Venice · Kênh Đào Lãng Mạn",
          realm: "earth",
          x: 52,
          y: 33,
          dateOrEra: "Đêm Lễ Hội Hóa Trang 1902",
          description: "Chiếc thuyền Gondola lướt nhẹ trên mặt nước tĩnh lặng, Sylvia trao cho người một nhành hoa hồng trắng.",
          loveQuote: "Dẫu cho vạn vật đổi dời, tình cảm này vẫn son sắt như ánh sao Bắc Đẩu.",
          stampIcon: "feather",
          stampScale: 1.0,
          stampColor: "#059669",
          stampRotation: -14
        }
      ],
      stamps: [
        {
          id: "stamp-2-1",
          waypointId: "wp-2-1",
          title: "HIỆP SĨ THÁNH HUY",
          locationName: "Pháo Đài Băng Eir",
          loveQuote: "Ta nguyện làm chiếc ô che mưa chắn gió cho người suốt cả cuộc đời.",
          icon: "sword",
          x: 25,
          y: 30,
          scale: 1.1,
          rotation: -5,
          color: "#1d4ed8",
          page: 1,
          date: "Năm 189"
        },
        {
          id: "stamp-2-2",
          waypointId: "wp-2-2",
          title: "PARIS NOSTALGIA",
          locationName: "Paris · Seine",
          loveQuote: "Người là câu thơ đẹp nhất mà ta muốn đọc lại suốt cả cuộc đời này.",
          icon: "rose",
          x: 68,
          y: 40,
          scale: 1.2,
          rotation: 14,
          color: "#be185d",
          page: 1,
          date: "1895.10.12"
        }
      ],
      comments: []
    }
  }
};

