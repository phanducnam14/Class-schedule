/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Clock, CheckCircle2, Server, BookOpen, Code, 
  Briefcase, FolderGit2, Play, Sparkles, ChevronLeft, ChevronRight, 
  RotateCcw, HelpCircle, CheckSquare, Award, Flame, AlertCircle, ToggleLeft, ToggleRight
} from 'lucide-react';

import { SCHEDULE_DATA } from './scheduleData';
import { DaySchedule, TaskProgress, StudyHours, StudyCategory } from './types';
import AllDaysModal from './components/AllDaysModal';
import FocusTimer from './components/FocusTimer';
import HourlySettings from './components/HourlySettings';

const DEFAULT_HOURS: StudyHours = {
  AWS: '15:00 - 16:30',
  TOEIC: '16:30 - 18:00',
  Coding: '18:00 - 20:00',
  Project: '18:00 - 20:00',
  Career: '18:00 - 20:00',
  Other: '18:00 - 20:00'
};

export default function App() {
  // Real time clock
  const [realTime, setRealTime] = useState<Date>(new Date());

  // Hours range state
  const [hours, setHours] = useState<StudyHours>(() => {
    const saved = localStorage.getItem('study_hours_cfg_v3');
    return saved ? JSON.parse(saved) : DEFAULT_HOURS;
  });

  // Track checked off tasks in localStorage
  const [taskProgress, setTaskProgress] = useState<TaskProgress>(() => {
    const saved = localStorage.getItem('study_tasks_progress');
    return saved ? JSON.parse(saved) : {};
  });

  // Selected preview day (useful for clicking through other days or simulating)
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [isAllDaysModalOpen, setIsAllDaysModalOpen] = useState(false);

  // Active training focus session state
  const [activeFocusSession, setActiveFocusSession] = useState<{
    category: StudyCategory;
    title: string;
  } | null>(null);

  // Sound generator for task tick-off
  const playSfxTick = (isChecked: boolean) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      if (isChecked) {
        // High, light pleasant pop
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.08);

        setTimeout(() => {
          const osc2 = audioCtx.createOscillator();
          const gain2 = audioCtx.createGain();
          osc2.connect(gain2);
          gain2.connect(audioCtx.destination);
          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(800, audioCtx.currentTime);
          gain2.gain.setValueAtTime(0.15, audioCtx.currentTime);
          osc2.start();
          osc2.stop(audioCtx.currentTime + 0.15);
        }, 60);
      } else {
        // Light low thud
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(300, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
      }
    } catch (e) {
      // Audio synthesis ignored if blocked or unsupported
    }
  };

  // Keep real-time clock ticking
  useEffect(() => {
    const timer = setInterval(() => {
      setRealTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Save task progress to storage
  useEffect(() => {
    localStorage.setItem('study_tasks_progress', JSON.stringify(taskProgress));
  }, [taskProgress]);

  // Compute active calendar day from current date
  const getActiveDayFromParams = (now: Date) => {
    // Convert standard date to Vietnam local time (UTC+7)
    // to be absolutely robust and consistent regardless of server/browser locales.
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const vnTime = new Date(utc + (7 * 60 * 60000));
    
    const h = vnTime.getHours();
    const m = vnTime.getMinutes();

    // 00:01 midnight rollover rule logic:
    // If we are at exactly 00:00 (meaning from 00:00:00 to 00:00:59, h === 0 && m === 0), 
    // then we are still considered as belonging to the PREVIOUS day's schedule.
    // At exactly 00:01 (h === 0 && m === 1) or later, we roll over to the current calendar date's schedule.
    let targetDayClock = new Date(vnTime.getTime());
    if (h === 0 && m === 0) {
      targetDayClock.setDate(targetDayClock.getDate() - 1);
    }

    const tYear = targetDayClock.getFullYear();
    const tMonth = targetDayClock.getMonth() + 1; // 1-indexed
    const tDay = targetDayClock.getDate();

    const formattedTargetDayStr = `${String(tDay).padStart(2, '0')}/${String(tMonth).padStart(2, '0')}`;

    // Find in schedule mapping
    const matchIndex = SCHEDULE_DATA.findIndex(
      dayObj => dayObj.dateStr === formattedTargetDayStr && tYear === 2026
    );

    if (matchIndex !== -1) {
      return {
        dayNumber: SCHEDULE_DATA[matchIndex].dayNumber,
        status: 'active' as const,
        dateKey: formattedTargetDayStr,
        explanation: `Ngày ${SCHEDULE_DATA[matchIndex].dayNumber} (${formattedTargetDayStr}/2026)`
      };
    }

    // Out of range computation
    const targetMid = new Date(tYear, tMonth - 1, tDay, 12, 0, 0).getTime();
    const day1Mid = new Date(2026, 5, 10, 12, 0, 0).getTime(); // 10/06

    if (targetMid < day1Mid) {
      return {
        dayNumber: 0, // Set to 0 to signify prep day / not started yet!
        status: 'before' as const,
        dateKey: formattedTargetDayStr,
        explanation: `Chưa bắt đầu lộ trình (Hôm nay ngày 9/6 chưa có lịch học)`
      };
    } else {
      return {
        dayNumber: 30,
        status: 'after' as const,
        dateKey: formattedTargetDayStr,
        explanation: `Hoàn tất lộ trình 30 ngày học (09/07)`
      };
    }
  };

  // Derive calculated active state
  const computedState = getActiveDayFromParams(realTime);
  const currentActiveDayNumber = computedState.dayNumber;

  // Set selected day on startup or when the active day changes
  useEffect(() => {
    if (currentActiveDayNumber > 0) {
      setSelectedDayNumber(currentActiveDayNumber);
    } else {
      setSelectedDayNumber(1); // Default to Day 1 preview if route hasn't started yet!
    }
  }, [currentActiveDayNumber]);

  // Current day item data
  const currentDayData = SCHEDULE_DATA.find(d => d.dayNumber === selectedDayNumber) || SCHEDULE_DATA[0];

  const handleToggleTask = (category: StudyCategory, index: number) => {
    const key = `${category}-${index}`;
    const dayProgress = taskProgress[selectedDayNumber] || {};
    const updatedState = !dayProgress[key];
    
    playSfxTick(updatedState);

    setTaskProgress(prev => ({
      ...prev,
      [selectedDayNumber]: {
        ...dayProgress,
        [key]: updatedState
      }
    }));
  };

  const handleSaveHours = (newHours: StudyHours) => {
    setHours(newHours);
    localStorage.setItem('study_hours_cfg_v3', JSON.stringify(newHours));
  };

  const handleResetHours = () => {
    setHours(DEFAULT_HOURS);
    localStorage.removeItem('study_hours_cfg_v3');
  };

  // Reset progress statistics helper
  const handleResetProgress = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lịch sử tiến độ học tập? Thao tác này sẽ xóa tất cả dấu tích đã làm.')) {
      setTaskProgress({});
      setTaskProgress({});
    }
  };

  // Select study hours text dynamically based on the category name
  const getCategoryHoursStr = (category: StudyCategory) => {
    return hours[category] || '';
  };

  // Categories and their color branding configurations (Light Anime Theme)
  const getCategoryTheme = (category: StudyCategory) => {
    switch (category) {
      case 'AWS':
        return {
          textColor: 'text-sky-900',
          cardBg: 'bg-[#EDF6FD] border-[#D0E5F5] hover:border-[#9BC9EE] hover:bg-[#E5F2FC] shadow-[2px_2px_0px_rgba(110,165,225,0.1)]',
          badgeBg: 'bg-[#D2E7F7] text-sky-850 hover:bg-[#BFDCF5]',
          accentColor: 'text-[#0284C7]',
          icon: <Server className="w-5 h-5 text-sky-600 shrink-0" />
        };
      case 'TOEIC':
        return {
          textColor: 'text-indigo-900',
          cardBg: 'bg-[#F1F3FE] border-[#DDE2F9] hover:border-[#BFC6F5] hover:bg-[#E8ECFD] shadow-[2px_2px_0px_rgba(79,70,229,0.08)]',
          badgeBg: 'bg-[#E3E8FF] text-indigo-850 hover:bg-[#D5DCFF]',
          accentColor: 'text-[#4F46E5]',
          icon: <BookOpen className="w-5 h-5 text-indigo-600 shrink-0" />
        };
      case 'Coding':
        return {
          textColor: 'text-rose-900',
          cardBg: 'bg-[#FFF5F5] border-[#FDCACA] hover:border-[#FCA5A5] hover:bg-[#FEE2E2] shadow-[2px_2px_0px_rgba(239,68,68,0.08)]',
          badgeBg: 'bg-[#FEE2E2] text-[#B91C1C] hover:bg-[#FCD2D2]',
          accentColor: 'text-[#EF4444]',
          icon: <Code className="w-5 h-5 text-[#EF4444] shrink-0" />
        };
      case 'Project':
        return {
          textColor: 'text-amber-950',
          cardBg: 'bg-[#FEFBF0] border-[#FDEFCB] hover:border-[#FCD34D] hover:bg-[#FFFBEB] shadow-[2px_2px_0px_rgba(245,158,11,0.08)]',
          badgeBg: 'bg-[#FEF3C7] text-amber-850 hover:bg-[#FCEAA5]',
          accentColor: 'text-[#D97706]',
          icon: <FolderGit2 className="w-5 h-5 text-amber-600 shrink-0" />
        };
      case 'Career':
        return {
          textColor: 'text-pink-900',
          cardBg: 'bg-[#FDF2F8] border-[#FCE7F3] hover:border-[#F9A8D4] hover:bg-[#FCE7F3] shadow-[2px_2px_0px_rgba(236,72,153,0.08)]',
          badgeBg: 'bg-[#FCE7F3] text-pink-850 hover:bg-[#FBCFE8]',
          accentColor: 'text-[#DB2777]',
          icon: <Briefcase className="w-5 h-5 text-pink-650 shrink-0" />
        };
      default:
        return {
          textColor: 'text-slate-800',
          cardBg: 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1] shadow-[2px_2px_0px_rgba(100,116,139,0.05)]',
          badgeBg: 'bg-[#F1F5F9] text-slate-850',
          accentColor: 'text-[#475569]',
          icon: <CheckSquare className="w-5 h-5 text-slate-600 shrink-0" />
        };
    }
  };

  // Progress stats calculators for currently viewed day
  const calculateDayStats = (day: DaySchedule) => {
    let total = 0;
    let completed = 0;
    
    day.topics.forEach(topic => {
      topic.items.forEach((_, idx) => {
        total++;
        const key = `${topic.category}-${idx}`;
        if (taskProgress[day.dayNumber]?.[key]) {
          completed++;
        }
      });
    });

    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  };

  const dayStats = calculateDayStats(currentDayData);

  // Time helper formats
  const formatVNClockTime = (dateObj: Date) => {
    // Return standard formatted clock time for display
    const utc = dateObj.getTime() + dateObj.getTimezoneOffset() * 60000;
    const vnTime = new Date(utc + (7 * 60 * 60000));
    const hours = String(vnTime.getHours()).padStart(2, '0');
    const minutes = String(vnTime.getMinutes()).padStart(2, '0');
    const seconds = String(vnTime.getSeconds()).padStart(2, '0');
    const day = String(vnTime.getDate()).padStart(2, '0');
    const month = String(vnTime.getMonth() + 1).padStart(2, '0');
    return {
      clock: `${hours}:${minutes}:${seconds}`,
      dateStr: `${day}/${month}/${vnTime.getFullYear()}`
    };
  };

  const realVNTime = formatVNClockTime(realTime);

  return (
    <div className="min-h-screen bg-[#F3F7FA] text-[#2C3E50] font-sans selection:bg-sky-200 selection:text-sky-900 flex flex-col justify-between py-8 px-4 md:px-12 relative overflow-x-hidden animate-fade-in">
      
      {/* Main layout frame limits */}
      <div className="w-full max-w-5xl mx-auto flex-1 flex flex-col justify-center relative z-10">
        {/* Dynamic Warning if not started/prep day */}
        {currentActiveDayNumber === 0 ? (
          <div className="mb-6 bg-amber-50/90 border border-amber-200 text-amber-900 p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
            <span className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
              <span>
                Hôm nay là Ngày <strong className="text-amber-950 font-bold">09/06/2026</strong>. Lộ trình học 30 ngày sẽ chính thức bắt đầu vào ngày <strong className="text-sky-600 font-extrabold">10/06/2026</strong> lúc <strong className="text-amber-950 font-bold">15:00</strong> (không có lịch học hôm nay). Bạn đang xem trước Ngày 1.
              </span>
            </span>
          </div>
        ) : selectedDayNumber !== currentActiveDayNumber ? (
          <div className="mb-6 bg-rose-50/90 border border-rose-200 text-rose-900 p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
            <span className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
              <span>
                Đang xem trước <strong className="text-rose-950 font-bold">Ngày {selectedDayNumber}</strong>. Lịch hệ thống hiện tại là <strong className="text-rose-600 font-bold">Ngày {currentActiveDayNumber}</strong>.
              </span>
            </span>
            <button
              onClick={() => setSelectedDayNumber(currentActiveDayNumber)}
              className="font-bold underline text-rose-700 hover:text-rose-900 transition-colors cursor-pointer"
            >
              [VỀ NGÀY HÔM NAY]
            </button>
          </div>
        ) : null}

        {/* MAIN DISPLAY: SINGLE BIG BOARD CARD (Ô LỚN DUY NHẤT) */}
        <motion.div
          id="main-schedule-box"
          layout
          className="bg-white text-slate-850 flex flex-col transition-all duration-300 relative group border-2 border-[#BCD8F0] shadow-[6px_6px_0px_rgba(110,165,225,0.18)] rounded-3xl pt-8 pb-1"
        >

          {/* CARD BODY CONTENT */}
          <div className="flex-grow flex flex-col justify-between px-6 sm:px-10">
            
            {/* 1. Header of the Big Card */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#EAF2F9] pb-8 mb-8">
              
              {/* Day Badge & Date Selection */}
              <div className="flex flex-col md:flex-row md:items-end gap-6">
                <div>
                  <p className="text-sky-500 font-mono text-xs font-bold tracking-widest uppercase mb-1.5">// KẾ HOẠCH HỮU ÍCH</p>
                  <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-none uppercase text-sky-950">
                    {currentDayData.dateStr}<span className="text-[#38BDF8]">.</span>
                  </h1>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold font-sans tracking-wide uppercase text-sky-800 bg-[#E8F3FD] border border-[#CDE1F5] px-3.5 py-1 rounded-full">
                      NGÀY {currentDayData.dayNumber}/30
                    </span>

                    {currentDayData.dayNumber === currentActiveDayNumber && (
                      <span className="inline-flex items-center gap-1.5 text-sky-600 text-xs font-bold tracking-wider uppercase">
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-ping" />
                        ĐANG DIỄN RA
                      </span>
                    )}
                  </div>

                  {/* Absolute date values & navigation */}
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500 font-sans text-xs">
                      Lộ Trình Lập Trình & Đám Mây Tinh Hoa
                    </span>
                    
                    <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
                      <button
                        disabled={selectedDayNumber <= 1}
                        onClick={() => setSelectedDayNumber(prev => Math.max(1, prev - 1))}
                        className={`p-1 rounded-lg transition-colors ${
                          selectedDayNumber <= 1 
                            ? 'text-slate-300 bg-transparent pointer-events-none' 
                            : 'text-slate-600 hover:bg-sky-50 hover:text-sky-600 cursor-pointer'
                        }`}
                        title="Ngày trước"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        disabled={selectedDayNumber >= 30}
                        onClick={() => setSelectedDayNumber(prev => Math.min(30, prev + 1))}
                        className={`p-1 rounded-lg transition-colors ${
                          selectedDayNumber >= 30 
                            ? 'text-slate-300 bg-transparent pointer-events-none' 
                            : 'text-slate-600 hover:bg-sky-50 hover:text-sky-600 cursor-pointer'
                        }`}
                        title="Ngày tiếp theo"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time Clock display */}
              <div className="text-right shrink-0">
                <div className="text-5xl font-mono tracking-tighter text-sky-600 font-extrabold">
                  {realVNTime.clock}
                </div>
                <p className="text-slate-400 font-mono text-[9px] uppercase tracking-widest mt-1">
                  VN (UTC+7) // THỜI GIAN THỰC
                </p>
              </div>

            </div>

            {/* 2. Top-level overall day progress indicator */}
            <div className="bg-[#FAFBFD] border border-sky-100 p-5 rounded-2xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[2px_2px_8px_rgba(0,0,0,0.015)]">
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      className="text-sky-100/70"
                      strokeWidth="3.5"
                      fill="transparent"
                      stroke="currentColor"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      className="text-sky-500 transition-all duration-500"
                      strokeWidth="3.5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 20}
                      strokeDashoffset={2 * Math.PI * 20 * (1 - dayStats.percent / 100)}
                      strokeLinecap="round"
                      stroke="currentColor"
                    />
                  </svg>
                  <span className="absolute font-sans text-xs font-black text-sky-600">
                    {dayStats.percent}%
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-sky-400 font-mono tracking-wider uppercase block">// TIẾN ĐỘ HOÀN THÀNH NGÀY</span>
                  <p className="text-sm font-bold text-slate-700 mt-0.5 font-sans">
                    Đã hoàn thành {dayStats.completed} trên tổng số {dayStats.total} mục tiêu ngày hôm nay
                  </p>
                </div>
              </div>

              {/* Settings layout custom list */}
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <HourlySettings hours={hours} onSaveHours={handleSaveHours} onReset={handleResetHours} />
                <button
                  onClick={handleResetProgress}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-rose-50 rounded-lg text-xs transition-colors cursor-pointer border border-slate-200 hover:border-rose-200"
                  title="Đặt lại tiến trình hôm nay"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* 3. Detailed Contents columns - Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch flex-1">
              
              {currentDayData.topics.length === 0 ? (
                <div className="col-span-3 text-center py-16 text-slate-500 bg-[#FAFBFD] rounded-2xl border border-sky-100 flex flex-col items-center justify-center">
                  <span className="text-4xl mb-3">🎐</span>
                  <p className="font-bold text-sm text-slate-700">Hôm nay không có lịch học chính thức nào.</p>
                  <p className="text-xs text-slate-450 mt-1">Hãy tận hưởng thời gian chuẩn bị khởi động!</p>
                </div>
              ) : (
                currentDayData.topics.map((topic, colIdx) => {
                  const theme = getCategoryTheme(topic.category);
                  const scheduledHours = getCategoryHoursStr(topic.category);

                  return (
                    <div 
                      key={colIdx} 
                      className={`border ${theme.cardBg} p-5 flex flex-col justify-between transition-all duration-300 rounded-2xl relative`}
                    >
                      {/* Topic Category Card Header */}
                      <div>
                        <div className="flex items-center justify-between border-b border-black/5 w-full pb-3 mb-4">
                          <div className="flex items-center gap-2">
                            {theme.icon}
                            <span className="text-xs font-bold font-sans text-slate-700 uppercase tracking-wide">
                              0{colIdx + 1}. {topic.category}
                            </span>
                          </div>

                          <div className="flex items-center" title="Khung giờ học theo lịch">
                            <span className="text-[10px] font-mono font-bold text-slate-600 bg-white/90 px-2 py-0.5 border border-slate-200/50 rounded-md">
                              {scheduledHours}
                            </span>
                          </div>
                        </div>

                        {/* Heading of study */}
                        <h3 className="font-black text-slate-900 text-sm tracking-tight mb-4 leading-snug">
                          {topic.title}
                        </h3>

                        {/* Sub Tasks Bullet Items with checklist button */}
                        <div className="space-y-2.5 mb-4">
                          {topic.items.map((item, itemIdx) => {
                            const isChecked = !!taskProgress[selectedDayNumber]?.[`${topic.category}-${itemIdx}`];

                            return (
                              <button
                                key={itemIdx}
                                onClick={() => handleToggleTask(topic.category, itemIdx)}
                                className={`w-full flex items-start gap-2.5 p-2.5 text-left transition-all text-xs cursor-pointer select-none rounded-xl border ${
                                  isChecked 
                                    ? 'bg-emerald-50/70 border-emerald-100/80 text-emerald-800 line-through decoration-emerald-500/50 font-medium font-sans animate-fade-in' 
                                    : 'text-slate-700 bg-white/80 hover:bg-white border-slate-200/40 hover:border-slate-300 shadow-[1px_1px_2px_rgba(0,0,0,0.015)] font-sans'
                                }`}
                              >
                                <span className="shrink-0 select-none mt-0.5">
                                  {isChecked ? (
                                    <span className="font-black text-[10px] bg-emerald-500 text-white w-4 h-4 rounded-full flex items-center justify-center shadow-sm">✓</span>
                                  ) : (
                                    <span className="font-mono text-[9px] border-2 border-slate-300 w-4 h-4 rounded-full flex items-center justify-center text-transparent hover:text-slate-300">•</span>
                                  )}
                                </span>
                                <span className="leading-relaxed pl-1">{item}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Launch Focus Timer button for session */}
                      <div className="pt-4 border-t border-black/5 mt-auto">
                        
                        {/* Custom Category Block visuals dynamically matched */}
                        {topic.category === 'AWS' && (
                          <div className="mb-4 p-3 bg-sky-50/50 border-l-2 border-sky-400 text-[10px] rounded-r-lg">
                            <p className="text-[9px] text-sky-600 mb-2 font-mono uppercase tracking-wider font-bold">// LỆNH LINUX CẦN NHỚ</p>
                            <div className="grid grid-cols-3 gap-1 font-mono text-sky-900">
                              {selectedDayNumber <= 7 ? (
                                <>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">pwd</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">ls</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">cd</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">mkdir</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">touch</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">rm</span>
                                </>
                              ) : selectedDayNumber <= 14 ? (
                                <>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">chmod</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">chown</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">sudo</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">process</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">service</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">htop</span>
                                </>
                              ) : (
                                <>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">ssh</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">dns</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">http</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">port</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">systemctl</span>
                                  <span className="p-0.5 bg-white/80 border border-sky-100 rounded text-center">https</span>
                                </>
                              )}
                            </div>
                          </div>
                        )}

                        {topic.category === 'TOEIC' && (
                          <div className="mb-4 border border-indigo-100 h-16 flex flex-col items-center justify-center bg-indigo-50/30 rounded-xl select-none relative overflow-hidden group">
                              <div className="absolute top-1 right-1.5 font-mono text-[7px] text-indigo-400 tracking-wider uppercase">// Ghi Nhận Điểm</div>
                              <span className="text-indigo-900 font-bold text-sm tracking-widest uppercase">MINI SCORE</span>
                              <span className="text-[9px] font-sans text-indigo-600 -mt-0.5 block">Đã thi thử 100 câu mini test</span>
                          </div>
                        )}

                        {topic.category === 'Coding' && (
                          <div className="mb-4 p-3 bg-rose-50/50 text-rose-955 rounded-xl border border-rose-100/50 relative overflow-hidden">
                            <span className="absolute top-1 right-1.5 bg-rose-200 text-rose-800 text-[7px] font-mono font-bold uppercase px-1 py-0.2 rounded">OOP</span>
                            <p className="text-[10px] font-bold uppercase mb-0.5 text-rose-800">Tư Duy Hướng Đối Tượng</p>
                            <p className="text-[9.5px] leading-tight text-rose-700/90">Áp dụng SOLID và mẫu thiết kế tự nhiên qua các bài thực hành.</p>
                          </div>
                        )}

                        <button
                          onClick={() => {
                            setActiveFocusSession({
                              category: topic.category,
                              title: topic.title
                            });
                            // scroll cleanly to timer view
                            setTimeout(() => {
                              document.getElementById('focus-timer-anchor')?.scrollIntoView({ behavior: 'smooth' });
                            }, 100);
                          }}
                          className="w-full py-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-sky-600 text-white font-sans font-bold text-xs uppercase tracking-wide transition-all cursor-pointer shadow-sm"
                        >
                          <Play className="w-3.5 h-3.5 fill-current text-white" />
                          <span>Học Tập Tập Trung (Pomodoro)</span>
                        </button>
                      </div>

                    </div>
                  );
                })
              )}

            </div>

            {/* 4. Focus study area widget */}
            <div id="focus-timer-anchor" className="relative">
              <AnimatePresence>
                {activeFocusSession && (
                  <FocusTimer
                    category={activeFocusSession.category}
                    topicTitle={activeFocusSession.title}
                    onClose={() => setActiveFocusSession(null)}
                    onTimerComplete={() => {
                      // Trigger any success audio message or confetti
                    }}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* 5. Motivational prompt & Next Day summary */}
            <div className="mt-8 pt-6 border-t border-[#EAF2F9] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full shrink-0"></span>
                <span className="italic text-slate-600">
                  {dayStats.percent === 100 
                    ? "🎉 Hoàn hảo! Bạn đã chinh phục toàn bộ mục tiêu hôm nay rồi, tuyệt vời lắm!"
                    : "💡 Hoàn thành từng mục để tiến nhanh hơn trên hành trình 30 ngày."}
                </span>
              </div>

              {/* Hover indicator for Rollover */}
              <div className="flex items-center gap-2 bg-[#EDF6FD] border border-[#BCD4E6] px-3.5 py-1.5 rounded-xl font-sans text-[11px] text-sky-850">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping" />
                <span>Chuyển ngày tự động: <strong className="font-bold text-sky-950">Sau 00:01 sáng</strong></span>
              </div>
            </div>

          </div>

          {/* BOARD FOOTER: Small button to view the entire roadmap modal representation */}
          <div className="bg-[#FAFBFD] border-t border-[#EAF2F9] px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 rounded-b-3xl">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
              <span>Lịch học tự động chuyển tiếp theo thời gian Việt Nam từ ngày mốc 10/06/2026.</span>
            </div>

            {/* View Complete Schedule button */}
            <button
              onClick={() => setIsAllDaysModalOpen(true)}
              className="px-6 py-2.5 bg-[#E8F3FD] hover:bg-sky-600 hover:text-white text-sky-850 font-bold uppercase text-xs tracking-wider rounded-xl transition-all duration-300 cursor-pointer border border-[#BCD8F0] shadow-xs"
            >
              Xem tất cả lịch học
            </button>
          </div>

        </motion.div>

        {/* TIME CONTEXT INFOGRAPHIC DIALOG (Clean layout bounds) */}
        <div className="mt-6 text-center font-sans">
          <p className="text-[10px] text-slate-400 tracking-wide uppercase leading-relaxed font-semibold">
            Hệ thống tự động lưu trữ hành trình học tập cục bộ qua localStorage.<br />
            Designed with love for Devs aiming for AWS, Linux, System Engineering & TOEFL/TOEIC Mastery.
          </p>
        </div>

      </div>

      {/* ROADMAP POPUP DIALOG WINDOW */}
      <AllDaysModal
        isOpen={isAllDaysModalOpen}
        onClose={() => setIsAllDaysModalOpen(false)}
        scheduleData={SCHEDULE_DATA}
        currentRealDay={currentActiveDayNumber}
        selectedPreviewDay={selectedDayNumber}
        onSelectDay={(dayNum) => {
          setSelectedDayNumber(dayNum);
        }}
        taskProgress={taskProgress}
      />

    </div>
  );
}
