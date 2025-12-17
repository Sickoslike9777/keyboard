"use client";

import React, { useState, useEffect, useRef } from 'react';
import { audioEngine, type SwitchType, type MaterialType } from '@/core/audio-engine';
import { clsx } from 'clsx';
import { X } from 'lucide-react'; 

interface TypingRoomProps {
  material: MaterialType;
  keyMap: Record<string, SwitchType>;
  onClose: () => void;
}

// ВАЖНО: export const (именованный экспорт)
export const TypingRoom = ({ material, keyMap, onClose }: TypingRoomProps) => {
  const [text, setText] = useState("");
  const [wpm, setWpm] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textAreaRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    let keyId = e.key.toLowerCase();
    const switchType = keyMap[keyId] || keyMap['space'] || 'blue';
    // Инициализируем аудио при первом нажатии
    audioEngine.init();
    audioEngine.triggerKey(material, switchType);

    if (!startTime) setStartTime(Date.now());
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);

    if (startTime) {
      const timeSpentMinutes = (Date.now() - startTime) / 60000;
      const words = newText.trim().split(/\s+/).length;
      if (timeSpentMinutes > 0) {
        setWpm(Math.round(words / timeSpentMinutes));
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-slate-200 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
      
      <div className="absolute top-24 w-full max-w-4xl flex justify-between items-center px-6 z-10">
        <div className="flex gap-4 text-sm font-mono text-slate-500">
          <div>ASMR ROOM_</div>
          <div className={clsx(wpm > 100 ? "text-green-400" : "text-slate-400")}>WPM: {wpm}</div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-6 h-6" /></button>
      </div>

      <div className="relative w-full max-w-3xl z-10">
        <textarea
          ref={textAreaRef}
          value={text}
          onKeyDown={handleKeyDown}
          onChange={handleChange}
          placeholder="Start typing..."
          className="w-full h-[60vh] bg-transparent resize-none outline-none border-none text-2xl md:text-4xl font-serif leading-relaxed text-slate-300 placeholder:text-slate-700 text-center selection:bg-blue-500/30"
          spellCheck={false}
        />
      </div>
      <div className="absolute bottom-10 text-xs text-slate-600 font-mono">ESC to exit</div>
    </div>
  );
};