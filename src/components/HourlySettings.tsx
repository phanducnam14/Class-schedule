import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Save, X, RefreshCw } from 'lucide-react';
import { StudyHours } from '../types';

interface HourlySettingsProps {
  hours: StudyHours;
  onSaveHours: (newHours: StudyHours) => void;
  onReset: () => void;
}

export default function HourlySettings({ hours, onSaveHours, onReset }: HourlySettingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localHours, setLocalHours] = useState<StudyHours>(hours);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveHours(localHours);
    setIsOpen(false);
  };

  const handleInputChange = (category: keyof StudyHours, value: string) => {
    setLocalHours(prev => ({
      ...prev,
      [category]: value
    }));
  };

  return (
    <div className="relative">
      <button
        onClick={() => {
          setLocalHours(hours);
          setIsOpen(!isOpen);
        }}
        className="flex items-center gap-1.5 px-3.5 py-1.5 text-slate-600 hover:text-sky-600 hover:bg-sky-50 border border-slate-200 hover:border-[#BCD8F0] rounded-xl text-xs font-sans font-bold transition-all duration-200 cursor-pointer shadow-xs"
        title="Thay đổi giờ học tự chọn"
      >
        <Settings className="w-3.5 h-3.5" />
        <span>Cấu hình giờ học</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for close clicking */}
            <div 
              className="fixed inset-0 z-30" 
              onClick={() => setIsOpen(false)}
            />

            {/* Float container */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-sky-100 p-4 z-40"
            >
              <div className="flex items-center justify-between mb-3 border-b border-sky-50 pb-2">
                <h4 className="text-xs font-black uppercase tracking-wide text-sky-950 font-sans">Thời lượng tự chọn</h4>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-sky-600 rounded font-sans text-xs font-bold"
                >
                  [X]
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 font-sans">
                <div>
                  <label className="text-[10px] font-black text-slate-500 block mb-1 uppercase tracking-wider">Môn AWS / Linux</label>
                  <input
                    type="text"
                    value={localHours.AWS}
                    onChange={(e) => handleInputChange('AWS', e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-2.5 py-1.5 focus:border-[#38BDF8] focus:outline-none"
                    placeholder="e.g. 15:00 - 16:30"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-500 block mb-1 uppercase tracking-wider">Môn ôn TOEIC</label>
                  <input
                    type="text"
                    value={localHours.TOEIC}
                    onChange={(e) => handleInputChange('TOEIC', e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-2.5 py-1.5 focus:border-[#38BDF8] focus:outline-none"
                    placeholder="e.g. 16:30 - 18:00"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-500 block mb-1 uppercase tracking-wider">Môn Coding (OOP/SOLID)</label>
                  <input
                    type="text"
                    value={localHours.Coding}
                    onChange={(e) => handleInputChange('Coding', e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-2.5 py-1.5 focus:border-[#38BDF8] focus:outline-none"
                    placeholder="e.g. 18:00 - 19:30"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-500 block mb-1 uppercase tracking-wider">Môn Dự án (Project)</label>
                  <input
                    type="text"
                    value={localHours.Project}
                    onChange={(e) => handleInputChange('Project', e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-2.5 py-1.5 focus:border-[#38BDF8] focus:outline-none"
                    placeholder="e.g. 18:00 - 20:00"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-500 block mb-1 uppercase tracking-wider">Môn Sự nghiệp / Khác</label>
                  <input
                    type="text"
                    value={localHours.Career}
                    onChange={(e) => handleInputChange('Career', e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-2.5 py-1.5 focus:border-[#38BDF8] focus:outline-none"
                    placeholder="e.g. 18:00 - 20:00"
                  />
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Khôi phục về giờ mặc định?')) {
                        onReset();
                        setIsOpen(false);
                      }
                    }}
                    className="flex items-center gap-1 text-[9px] text-[#0284C7] hover:text-white py-1 rounded-lg border border-[#BCD8F0] bg-sky-50 hover:bg-sky-600 px-2.5 transition-colors font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> MẶC ĐỊNH
                  </button>

                  <button
                    type="submit"
                    className="flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-3.5 py-1.5 text-[10px] font-black uppercase tracking-wider cursor-pointer transition-colors shadow-sm"
                  >
                    <Save className="w-3 h-3" /> LƯU GIỜ
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
