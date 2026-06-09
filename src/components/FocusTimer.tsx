import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Flame, CheckCircle, Volume2, VolumeX, Sparkles, X } from 'lucide-react';

interface FocusTimerProps {
  category: string;
  topicTitle: string;
  onTimerComplete: () => void;
  onClose: () => void;
}

export default function FocusTimer({
  category,
  topicTitle,
  onTimerComplete,
  onClose
}: FocusTimerProps) {
  // Preset: 25 minutes = 1500 seconds
  const POMODORO_TIME = 25 * 60;
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [timerMode, setTimerMode] = useState<'pomodoro' | 'stopwatch'>('pomodoro');
  const [stopwatchSeconds, setStopwatchSeconds] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Sound generator
  const playBuzzer = () => {
    if (!isSoundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5 note
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.15);
      
      // Secondary pleasant chime
      setTimeout(() => {
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5 note
        gain2.gain.setValueAtTime(0.35, audioCtx.currentTime);
        osc2.start();
        osc2.stop(audioCtx.currentTime + 0.3);
      }, 150);
    } catch (e) {
      console.warn('Audio synthesis failed:', e);
    }
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (timerMode === 'pomodoro') {
          setSecondsLeft((prev) => {
            if (prev <= 1) {
              clearInterval(intervalRef.current!);
              setIsRunning(false);
              playBuzzer();
              onTimerComplete();
              return 0;
            }
            return prev - 1;
          });
        } else {
          setStopwatchSeconds((prev) => prev + 1);
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timerMode]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    if (timerMode === 'pomodoro') {
      setSecondsLeft(POMODORO_TIME);
    } else {
      setStopwatchSeconds(0);
    }
  };

  const toggleMode = (mode: 'pomodoro' | 'stopwatch') => {
    setIsRunning(false);
    setTimerMode(mode);
    setSecondsLeft(POMODORO_TIME);
    setStopwatchSeconds(0);
  };

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-[#EDF6FD] border border-[#BCD4E6] text-slate-800 rounded-3xl p-6 shadow-sm mt-4 overflow-hidden relative"
    >
      {/* Background visual flair */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-305/40 rounded-full blur-2xl pointer-events-none" />

      {/* Top bar */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 animate-pulse text-sky-500" />
          <span className="text-xs font-sans font-extrabold tracking-wide uppercase text-sky-950">
            TRÌNH TẬP TRUNG HỌC TẬP
          </span>
          <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-white text-sky-800 border border-sky-100 font-sans">
            {category}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsSoundEnabled(!isSoundEnabled)}
            className="p-1 px-3 border border-sky-200/50 bg-white/80 hover:bg-white text-sky-600 rounded-lg transition-all font-sans text-[10px] font-bold cursor-pointer"
            title={isSoundEnabled ? "Tắt âm báo" : "Bật âm báo"}
          >
            {isSoundEnabled ? "LOA [BẬT]" : "MUTE [TẮT]"}
          </button>
          <button
            onClick={onClose}
            className="p-1 px-3 border border-rose-200 bg-white/80 hover:bg-rose-50 text-rose-500 rounded-lg transition-all cursor-pointer font-sans text-[10px] font-bold"
          >
            ĐÓNG
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-500 font-sans mb-4">
        Đang tập trung môn: <strong className="text-sky-950 font-extrabold">{topicTitle}</strong>
      </p>

      {/* Mode selectors */}
      <div className="flex justify-center mb-6">
        <div className="bg-white p-1 rounded-xl border border-sky-100 inline-flex text-xs font-sans">
          <button
            onClick={() => toggleMode('pomodoro')}
            className={`px-4 py-1.5 rounded-lg transition-all cursor-pointer font-bold uppercase tracking-wider text-[10px] ${
              timerMode === 'pomodoro' 
                ? 'bg-[#0284C7] text-white shadow-xs' 
                : 'text-slate-400 hover:text-sky-600'
            }`}
          >
            Pomodoro (25P)
          </button>
          <button
            onClick={() => toggleMode('stopwatch')}
            className={`px-4 py-1.5 rounded-lg transition-all cursor-pointer font-bold uppercase tracking-wider text-[10px] ${
              timerMode === 'stopwatch' 
                ? 'bg-[#0284C7] text-white shadow-xs' 
                : 'text-slate-400 hover:text-sky-600'
            }`}
          >
            Đồng hồ bấm giờ
          </button>
        </div>
      </div>

      {/* Timer Screen */}
      <div className="flex flex-col items-center mb-6">
        <div className="font-mono text-5xl font-black text-[#0284C7] tracking-widest leading-none select-none">
          {timerMode === 'pomodoro' ? formatTime(secondsLeft) : formatTime(stopwatchSeconds)}
        </div>
        
        {/* Simple Ring Indicator */}
        <div className="w-40 bg-white h-1.5 rounded-full mt-4 overflow-hidden border border-sky-100">
          <div 
            className="h-full rounded-full transition-all duration-1000 bg-[#0284C7]"
            style={{ 
              width: timerMode === 'pomodoro' 
                ? `${(secondsLeft / POMODORO_TIME) * 100}%` 
                : `${Math.min((stopwatchSeconds % 3600) / 36, 100)}%`
            }}
          />
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={handleStartPause}
          className={`flex items-center gap-2 px-6 py-2.5 text-xs font-black rounded-xl transition-all duration-300 font-sans uppercase tracking-wider cursor-pointer ${
            isRunning 
              ? 'bg-sky-100 text-sky-800 border border-sky-305' 
              : 'bg-slate-900 hover:bg-slate-800 text-white border-none shadow-xs'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-3.5 h-3.5 fill-current" /> Tạm dừng
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" /> Bắt đầu học
            </>
          )}
        </button>

        <button
          onClick={handleReset}
          className="flex items-center justify-center p-2.5 rounded-xl bg-white border border-slate-200 hover:border-sky-300 hover:bg-sky-50 transition-colors cursor-pointer text-slate-500 hover:text-sky-600"
          title="Đặt lại"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Success effect for Pomodoro complete */}
      {timerMode === 'pomodoro' && secondsLeft === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-[#EDF6FD] border border-[#38BDF8] flex flex-col items-center justify-center text-center p-4 z-20 font-sans"
        >
          <Sparkles className="w-8 h-8 text-[#0284C7] animate-bounce mb-2" />
          <h3 className="font-sans font-black text-sm text-sky-950 uppercase tracking-widest">Tuyệt cú mèo! Đã xong 25 phút!</h3>
          <p className="text-[10px] text-slate-500 mt-2 max-w-[280px] leading-relaxed">
            Học tập kiên trì tạo nên sự khác biệt lớn. Hãy đứng dậy vươn vai, thư giãn 5 phút trước khi tiếp tục nhé! 🎐
          </p>
          <button 
            onClick={handleReset}
            className="mt-4 px-5 py-2.5 bg-[#0284C7] hover:bg-sky-600 text-white font-bold uppercase text-xs tracking-wider flex items-center gap-1.5 rounded-xl transition-colors duration-300"
          >
            Tiếp tục học <CheckCircle className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
