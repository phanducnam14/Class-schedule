import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Calendar, CheckCircle2, ChevronRight, Server, BookOpen, Code, Briefcase, FolderGit2, Play
} from 'lucide-react';
import { DaySchedule, TaskProgress, StudyCategory } from '../types';

interface AllDaysModalProps {
  isOpen: boolean;
  onClose: () => void;
  scheduleData: DaySchedule[];
  currentRealDay: number;
  selectedPreviewDay: number;
  onSelectDay: (dayNumber: number) => void;
  taskProgress: TaskProgress;
}

const getCategoryIcon = (category: StudyCategory) => {
  switch (category) {
    case 'AWS':
      return <Server className="w-3.5 h-3.5 text-sky-600 shrink-0" />;
    case 'TOEIC':
      return <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />;
    case 'Coding':
      return <Code className="w-3.5 h-3.5 text-rose-500 shrink-0" />;
    case 'Project':
      return <FolderGit2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />;
    case 'Career':
      return <Briefcase className="w-3.5 h-3.5 text-pink-600 shrink-0" />;
    default:
      return <Play className="w-3.5 h-3.5 text-slate-500 shrink-0" />;
  }
};

const getCategoryBg = (category: StudyCategory) => {
  switch (category) {
    case 'AWS':
      return 'bg-sky-50 border-sky-100/60 text-sky-800';
    case 'TOEIC':
      return 'bg-indigo-50 border-indigo-100/60 text-indigo-800';
    case 'Coding':
      return 'bg-rose-50 border-rose-100/60 text-rose-800';
    case 'Project':
      return 'bg-amber-50 border-amber-100/60 text-amber-800';
    case 'Career':
      return 'bg-pink-50 border-pink-105/60 text-pink-800';
    default:
      return 'bg-slate-50 border-slate-100 text-slate-700';
  }
};

export default function AllDaysModal({
  isOpen,
  onClose,
  scheduleData,
  currentRealDay,
  selectedPreviewDay,
  onSelectDay,
  taskProgress
}: AllDaysModalProps) {
  
  // Calculate stats for a given day
  const getDayStats = (day: DaySchedule) => {
    let total = 0;
    let completed = 0;
    
    day.topics.forEach(topic => {
      topic.items.forEach((_, itemIdx) => {
        total++;
        const key = `${topic.category}-${itemIdx}`;
        if (taskProgress[day.dayNumber]?.[key]) {
          completed++;
        }
      });
    });
    
    return { completed, total };
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-5xl h-[85vh] bg-white text-slate-800 rounded-3xl border-2 border-[#BCD8F0] shadow-2xl flex flex-col overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-sky-100/60 bg-[#FAFBFD]">
              <div>
                <h3 className="font-sans text-lg font-black uppercase tracking-tight text-sky-950 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-sky-500" />
                  Đường đến đỉnh núi: Lộ trình 30 ngày<span className="text-sky-400">.</span>
                </h3>
                <p className="text-[10px] text-slate-500 font-sans mt-0.5 font-medium uppercase tracking-wide">
                  Bắt đầu từ ngày 10/06/2026. Chọn ngày bất kỳ để xem thời khoá biểu chi tiết hôm đó.
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1 px-3 border border-sky-100 hover:border-sky-300 text-sky-600 hover:bg-sky-50 transition-all cursor-pointer rounded-lg font-sans text-xs font-bold"
              >
                [ĐÓNG X]
              </button>
            </div>

            {/* Quick Summary Stats at top */}
            <div className="px-6 py-4 bg-[#EDF6FD]/80 border-b border-sky-100/50 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-sans font-bold text-sky-950">
              <div>
                <span className="block text-[9px] text-[#0284C7] uppercase tracking-wider font-extrabold">// HÔM NAY LIÊN TỤC</span>
                <span className="text-sm font-extrabold text-[#0284C7] mt-0.5 block">
                  {currentRealDay > 0 && currentRealDay <= 30 ? `NGÀY ${currentRealDay}/30` : 'CHƯA KHỞI ĐỘNG (9/6)'}
                </span>
              </div>
              <div>
                <span className="block text-[9px] text-slate-400 uppercase tracking-wider">// ĐANG XEM TRƯỚC</span>
                <span className="text-sm font-black text-slate-800 mt-0.5 block">NGÀY {selectedPreviewDay}</span>
              </div>
              <div>
                <span className="block text-[9px] text-slate-400 uppercase tracking-wider">// TIẾN ĐỘ TỔNG THỂ</span>
                <span className="text-sm font-black text-emerald-600 mt-0.5 block">
                  {(() => {
                    let totalTasks = 0;
                    let completedTasks = 0;
                    scheduleData.forEach(d => {
                      const stats = getDayStats(d);
                      totalTasks += stats.total;
                      completedTasks += stats.completed;
                    });
                    const pct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;
                    return `${completedTasks}/${totalTasks} TASKS (${pct}%)`;
                  })()}
                </span>
              </div>
              <div>
                <span className="block text-[9px] text-slate-400 uppercase tracking-wider">// TRẠNG THÁI CHẾ ĐỘ</span>
                <span className="text-sm font-black text-slate-700 mt-0.5 block uppercase">
                  {currentRealDay === selectedPreviewDay ? 'Ngày thực tế' : 'Xem trước'}
                </span>
              </div>
            </div>

            {/* Grid list of days */}
            <div className="flex-1 overflow-y-auto p-6 bg-[#F3F7FA]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {scheduleData.map((day) => {
                  const { completed, total } = getDayStats(day);
                  const isToday = day.dayNumber === currentRealDay;
                  const isSelected = day.dayNumber === selectedPreviewDay;
                  const completionPercentage = total ? Math.round((completed / total) * 100) : 0;

                  return (
                    <motion.div
                      key={day.dayNumber}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.12 }}
                      onClick={() => {
                        onSelectDay(day.dayNumber);
                        onClose();
                      }}
                      className={`p-5 border text-left cursor-pointer transition-all duration-200 flex flex-col justify-between h-44 relative overflow-hidden rounded-2xl shadow-sm ${
                        isSelected 
                          ? 'bg-[#EBF5FE] border-[#38BDF8] ring-2 ring-sky-305' 
                          : isToday 
                            ? 'bg-sky-50/90 border-[#60A5FA]'
                            : 'bg-white border-slate-205 hover:border-sky-300 hover:bg-sky-50/20'
                      }`}
                    >
                      {/* Ribbon / Badge for states */}
                      {isToday && (
                        <span className="absolute top-0 right-0 bg-[#0284C7] text-[8px] uppercase font-black tracking-widest text-white px-2.5 py-0.5 rounded-bl-xl">
                          HÔM NAY
                        </span>
                      )}
                      
                      {/* Card internal content */}
                      <div>
                        {/* Day & Date */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-sans text-xs font-black text-sky-800 uppercase tracking-wide">
                            NGÀY {day.dayNumber}
                          </span>
                          <span className="text-slate-400 font-sans text-xs font-bold">
                            {day.dateStr}
                          </span>
                        </div>

                        {/* Preview of major topics */}
                        <div className="flex flex-wrap gap-1.5 mt-2 max-h-16 overflow-hidden">
                          {day.topics.map((t, idx) => (
                            <span 
                              key={idx}
                              className={`inline-flex items-center gap-1 text-[9px] font-sans font-semibold px-2 py-0.5 rounded-lg border ${getCategoryBg(t.category)}`}
                            >
                              {getCategoryIcon(t.category)}
                              <span className="truncate max-w-[90px]">{t.title}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom completion progress */}
                      <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-xs text-slate-500 font-sans">
                        <div className="flex items-center gap-2">
                          {completed === total && total > 0 ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <div className="w-4.5 h-4.5 rounded-full border border-slate-350 flex items-center justify-center bg-white">
                              <span className="text-[9px] font-bold text-[#0284C7]">{completed}</span>
                            </div>
                          )}
                          <span className="font-bold text-slate-700">
                            {completed}/{total} MỤC
                          </span>
                        </div>
                        
                        {/* Simple horizontal progress bar */}
                        <div className="w-20 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${
                              completed === total ? 'bg-emerald-500' : 'bg-[#0284C7]'
                            }`}
                            style={{ width: `${completionPercentage}%` }}
                          />
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Sticky close action bar at bottom */}
            <div className="px-6 py-4 border-t border-sky-100/60 bg-[#FAFBFD] flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-[#0284C7] hover:bg-sky-655 text-white font-bold uppercase text-xs tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
              >
                Đóng lại
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
