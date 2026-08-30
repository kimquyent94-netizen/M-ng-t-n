import React from 'react';
import { Scroll, Clock, Sparkles, Plus, Trash2, Edit3, CheckCircle2, Flame, Calendar, Tag } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectVaultSectionProps {
  projects: ProjectItem[];
  isCreatorMode: boolean;
  onAddNewProject: () => void;
  onEditProject: (project: ProjectItem) => void;
  onDeleteProject: (id: string) => void;
}

export const ProjectVaultSection: React.FC<ProjectVaultSectionProps> = ({
  projects,
  isCreatorMode,
  onAddNewProject,
  onEditProject,
  onDeleteProject,
}) => {
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Đã hoàn thiện':
        return 'bg-emerald-950/80 border-emerald-600 text-emerald-300';
      case 'Sắp debut':
        return 'bg-rose-950/80 border-rose-500 text-rose-300 animate-pulse';
      case 'Prompt & Bot test':
        return 'bg-purple-950/80 border-purple-600 text-purple-300';
      case 'Viết lore & kịch bản':
        return 'bg-amber-950/80 border-amber-600 text-amber-300';
      default:
        return 'bg-slate-950/80 border-slate-700 text-slate-300';
    }
  };

  return (
    <section id="section-projects" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-[rgba(204,0,0,0.25)] pb-4">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-serif-dream text-xs tracking-widest uppercase">
            <span>✦ WORK IN PROGRESS & ROADMAP</span>
            <span>·</span>
            <span>PROJECT VAULT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-dream font-black text-[#cc0000] text-glow mt-1 flex items-center gap-3">
            <span>Kho Dự Án Đang Làm</span>
            <span className="font-chinese text-2xl text-red-600">「 企划项目 」</span>
          </h2>
          <p className="text-xs sm:text-sm text-red-300/70 mt-1 max-w-xl">
            Theo dõi tiến độ phát triển các bot nhân vật mới, thế giới Open World và sự kiện roleplay sắp ra mắt của Mộng Tàn.
          </p>
        </div>

        {isCreatorMode && (
          <button
            onClick={onAddNewProject}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>+ Cập Nhật Dự Án Mới</span>
          </button>
        )}
      </div>

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group relative rounded-2xl bg-[#0a0305] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(204,0,0,0.35)] backdrop-blur-sm"
          >
            <div>
              {/* Optional Project Thumbnail */}
              {project.image && (
                <div className="relative w-full h-36 rounded-xl overflow-hidden mb-4 border border-[rgba(204,0,0,0.2)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-[rgba(204,0,0,0.5)] text-[10px] font-bold text-red-300">
                    {project.targetType}
                  </div>
                </div>
              )}

              {/* Header Badges */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono text-red-400 font-semibold flex items-center gap-1">
                  <Tag className="w-3 h-3 text-red-500" />
                  <span>@{project.targetName}</span>
                </span>

                <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getStatusBadgeClass(project.status)}`}>
                  {project.status}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif-dream text-base sm:text-lg font-bold text-red-200 group-hover:text-red-300 text-glow line-clamp-1">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-red-200/80 font-sans line-clamp-3 mt-2 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Progress Bar & Footer */}
            <div className="mt-5 pt-3 border-t border-[rgba(204,0,0,0.25)]">
              <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
                <span className="text-red-400/80">Tiến độ hoàn thiện:</span>
                <span className="font-bold text-red-300">{project.progress}%</span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-2 rounded-full bg-black border border-[rgba(204,0,0,0.3)] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-700 to-[#cc0000] shadow-[0_0_8px_#cc0000] transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>

              {/* Expected Date */}
              <div className="flex items-center justify-between mt-3 text-[11px] text-red-400/70 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-red-500" />
                  <span>Dự kiến: {project.expectedDate}</span>
                </span>

                {isCreatorMode && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onEditProject(project)}
                      className="p-1 rounded bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300"
                      title="Sửa tiến độ"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onDeleteProject(project.id)}
                      className="p-1 rounded bg-red-950 hover:bg-red-900 border border-red-800 text-red-300"
                      title="Xóa dự án"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
