"use client";

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { layout60 } from './data';
import { clsx } from 'clsx';
import { audioEngine, type SwitchType } from '@/core/audio-engine';
import { SWITCHES } from '@/core/data/switches';
import { PROFILES, type KeycapProfile } from '@/core/data/keycaps';

interface KeyboardPreviewProps {
  material: 'aluminum' | 'acrylic';
  keyMap: Record<string, SwitchType>;
  colorMap: Record<string, string>;
  activeProfile: KeycapProfile;
  // 👇 ВОТ ЭТИ СТРОКИ ИСПРАВЛЯЮТ ОШИБКУ КРАСНОГО ПОДЧЕРКИВАНИЯ
  selectedColorBrush: string;       
  selectedSwitchBrush: SwitchType;  
  onKeyUpdate: (keyId: string) => void;
}

export const KeyboardPreview = ({ 
  material, 
  keyMap, 
  colorMap, 
  activeProfile, 
  onKeyUpdate 
}: KeyboardPreviewProps) => {
  
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());
  const stateRef = useRef({ material, keyMap, onKeyUpdate });

  useEffect(() => {
    stateRef.current = { material, keyMap, onKeyUpdate };
  }, [material, keyMap, onKeyUpdate]);

  const triggerKey = useCallback((keyId: string) => {
    const currentProps = stateRef.current;
    
    setActiveKeys(prev => { const newSet = new Set(prev); newSet.add(keyId); return newSet; });

    audioEngine.init().then(() => {
        const switchType = currentProps.keyMap[keyId] || 'blue';
        audioEngine.triggerKey(currentProps.material, switchType);
    });

    currentProps.onKeyUpdate(keyId);

    setTimeout(() => {
        setActiveKeys(prev => { const newSet = new Set(prev); newSet.delete(keyId); return newSet; });
    }, 150);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      let keyId = e.key.toLowerCase();
      // Упрощенный маппинг
      if (e.code === 'Space') keyId = 'space';
      if (e.code === 'Escape') keyId = 'esc';
      if (e.code === 'Backspace') keyId = 'backspace';
      if (e.code === 'Enter') keyId = 'enter';
      if (e.code === 'Tab') keyId = 'tab';
      if (e.key === 'Shift') keyId = e.code === 'ShiftLeft' ? 'shift_l' : 'shift_r';
      if (e.key === 'Control') keyId = e.code === 'ControlLeft' ? 'ctrl_l' : 'ctrl_r';
      if (e.key === 'Alt') keyId = e.code === 'AltLeft' ? 'alt_l' : 'alt_r';
      
      const exists = layout60.some(row => row.some(k => k.id === keyId));
      if (exists) triggerKey(keyId);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerKey]);

  const isHighProfile = activeProfile === 'sa';
  const isFlat = activeProfile === 'xda';

  return (
    <div className={clsx("relative p-6 rounded-3xl transition-all duration-500 ease-in-out select-none", material === 'aluminum' ? "bg-[#15161e] shadow-[0_20px_40px_rgba(0,0,0,0.6)] ring-1 ring-white/10" : "bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(59,130,246,0.1)]")}>
      <div className="flex flex-col gap-2 p-3 bg-black/40 rounded-xl border border-white/5">
        {layout60.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2 items-end justify-center">
            {row.map((key) => {
              const isActive = activeKeys.has(key.id);
              const switchId = keyMap[key.id] || 'blue';
              const switchColor = SWITCHES.find(s => s.id === switchId)?.color || 'bg-blue-500';
              const keyColor = colorMap[key.id] || '#e2e8f0';
              const isLight = keyColor === '#e2e8f0' || keyColor === '#ffffff';

              return (
                <button
                  key={key.id}
                  onMouseDown={(e) => { e.preventDefault(); triggerKey(key.id); }}
                  className={clsx("relative flex items-center justify-center transition-all duration-75 z-10", isActive ? "translate-y-[4px] shadow-none" : "shadow-[0_4px_0_rgba(0,0,0,0.4)] hover:-translate-y-[1px]", { "rounded-md": !isHighProfile && !isFlat, "rounded-xl": isHighProfile, "rounded-sm": isFlat })}
                  style={{ width: `${key.width * 3.2}rem`, height: isHighProfile ? '4rem' : (isFlat ? '2.8rem' : '3rem'), backgroundColor: keyColor }}
                >
                  <span className={clsx("text-[10px] md:text-[11px] font-bold uppercase z-20 pointer-events-none select-none", isHighProfile ? "mb-4" : "mb-1", isLight ? "text-slate-800" : "text-white")}>{key.label}</span>
                  {key.type !== 'space' && (<div className={clsx("absolute -bottom-1 w-3/4 h-1.5 rounded-b opacity-40", switchColor, isActive && "opacity-90")} />)}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};