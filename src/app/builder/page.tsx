"use client";

import { useState } from "react";
import { KeyboardPreview } from "@/components/organisms/KeyboardPreview/KeyboardPreview";
// 👇 ИСПРАВЛЕННЫЙ ИМПОРТ:
import { TypingRoom } from "@/components/organisms/TypingRoom/TypingRoom";
import { clsx } from "clsx";
import { type SwitchType } from "@/core/audio-engine";
import { PROFILES, THEMES, type KeycapProfile } from "@/core/data/keycaps";
import { calculateTotal } from "@/core/utils/pricing";
import { ShoppingCart, Play, Monitor, Cpu, Palette, X, CreditCard, Lock, Loader2, CheckCircle } from "lucide-react"; 

export default function BuilderPage() {
  const [material, setMaterial] = useState<'aluminum' | 'acrylic'>('aluminum');
  const [isLowProfileCase, setIsLowProfileCase] = useState(false);
  const [keyMap, setKeyMap] = useState<Record<string, SwitchType>>({});
  const [selectedSwitch, setSelectedSwitch] = useState<SwitchType>('blue');
  const [activeProfile, setActiveProfile] = useState<KeycapProfile>('cherry');
  const [colorMap, setColorMap] = useState<Record<string, string>>({});
  const [selectedColor, setSelectedColor] = useState<string>('#e2e8f0');
  const [mode, setMode] = useState<'switch' | 'paint'>('paint');
  const [isTypingMode, setIsTypingMode] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalPrice = calculateTotal(material, keyMap, activeProfile);

  const handleKeyClick = (keyId: string) => {
    if (mode === 'switch') setKeyMap(prev => ({ ...prev, [keyId]: selectedSwitch }));
    else setColorMap(prev => ({ ...prev, [keyId]: selectedColor }));
  };

  const applyTheme = (themeName: keyof typeof THEMES) => {
    // Тут логика применения темы, оставим пока пустой или добавь свою
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => { setIsProcessing(false); setIsSuccess(true); }, 2000);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setTimeout(() => { setIsSuccess(false); setIsProcessing(false); }, 300);
  }

  return (
    <div className="flex h-screen w-full animate-aurora text-slate-200 overflow-hidden font-sans selection:bg-purple-500/30">
      
      {/* CHECKOUT */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative bg-[#0f1016] border border-white/10 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden p-0">
                <button onClick={closeCheckout} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors z-10"><X className="w-5 h-5 text-slate-400" /></button>
                {!isSuccess ? (
                    <div className="flex flex-col h-full">
                        <div className="p-8 border-b border-white/5 bg-gradient-to-r from-blue-900/20 to-transparent">
                            <h2 className="text-2xl font-black text-white mb-1">Checkout</h2>
                            <p className="text-sm text-blue-200 flex items-center gap-2"><Lock className="w-3 h-3" /> Secure SSL Connection</p>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="bg-white/5 rounded-xl p-4 space-y-3 text-sm">
                                <div className="flex justify-between"><span className="text-slate-400">Case ({material})</span><span className="font-mono text-white">${material === 'aluminum' ? 120 : 65}</span></div>
                                <div className="flex justify-between"><span className="text-slate-400">Switches</span><span className="font-mono text-white">~${Math.ceil(totalPrice * 0.4)}</span></div>
                                <div className="flex justify-between"><span className="text-slate-400">Keycaps</span><span className="font-mono text-white">${activeProfile === 'sa' ? 90 : 40}</span></div>
                                <div className="h-px bg-white/10 my-2" />
                                <div className="flex justify-between text-lg font-bold"><span className="text-white">Total</span><span className="text-green-400">${totalPrice}</span></div>
                            </div>
                            <button onClick={handlePayment} disabled={isProcessing} className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2">
                                {isProcessing ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</> : `Pay $${totalPrice}`}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="p-12 flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6"><CheckCircle className="w-10 h-10 text-green-500" /></div>
                        <h2 className="text-3xl font-black text-white mb-2">Payment Successful!</h2>
                        <button onClick={closeCheckout} className="mt-8 px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-slate-200 transition-colors">Return to Builder</button>
                    </div>
                )}
            </div>
        </div>
      )}

      {/* PREVIEW */}
      <div className="flex-1 relative flex flex-col items-center justify-center perspective-1000 z-10">
        <div className="absolute top-8 left-8">
            <button onClick={() => setIsTypingMode(true)} className="group flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-full border border-white/10 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
             <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-lg"><Play className="w-3 h-3 text-black fill-current ml-0.5" /></div>
             <div className="text-left"><div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mode</div><div className="text-sm font-bold text-white">Sound Test</div></div>
           </button>
        </div>
        <div className="scale-[0.85] xl:scale-100 transition-transform duration-500">
             <KeyboardPreview 
                material={material} keyMap={keyMap} colorMap={colorMap} activeProfile={activeProfile}
                selectedColorBrush={selectedColor} selectedSwitchBrush={selectedSwitch}
                onKeyUpdate={handleKeyClick}
            />
        </div>
        {isTypingMode && <TypingRoom material={material} keyMap={keyMap} onClose={() => setIsTypingMode(false)} />}
      </div>

      {/* MENU */}
      <div className="w-[420px] bg-black/60 backdrop-blur-2xl border-l border-white/10 flex flex-col z-20 shadow-2xl">
        <div className="p-8 border-b border-white/5"><h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2"><Monitor className="w-5 h-5 text-yellow-400" /> Konfigurator</h2></div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-10">
            {/* CASE */}
            <section className="space-y-4">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest"><CreditCard className="w-4 h-4" /> CASE & BASE</div>
                <div className="grid grid-cols-2 gap-3">
                     {['aluminum', 'acrylic'].map((mat) => (
                        <button key={mat} onClick={() => setMaterial(mat as any)} className={clsx("relative p-4 rounded-xl border transition-all text-left overflow-hidden group", material === mat ? "bg-blue-600 border-blue-500 text-white" : "bg-white/5 border-white/5 text-slate-400")}>
                            <span className="relative z-10 font-bold capitalize">{mat}</span>
                        </button>
                     ))}
                </div>
                <button onClick={() => setIsLowProfileCase(!isLowProfileCase)} className={clsx("w-full p-3 rounded-xl border flex justify-between items-center transition-all", isLowProfileCase ? "border-orange-500 bg-orange-500/10 text-orange-200" : "border-white/5 bg-white/5 text-slate-400")}>
                    <span className="text-xs font-bold">Low Profile Mode</span>
                    <div className={clsx("w-4 h-4 rounded-full border", isLowProfileCase ? "bg-orange-500 border-orange-500" : "border-slate-500")} />
                </button>
            </section>
            {/* SWITCHES */}
            <section className="space-y-4">
                <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-widest"><Cpu className="w-4 h-4" /> Switches</div><button onClick={() => setMode('switch')} className="text-[10px] bg-white/10 px-2 py-1 rounded text-slate-300 hover:bg-white/20">Edit</button></div>
                <div className="space-y-2">
                     {[{ id: 'blue', name: 'MX Blue', color: 'bg-blue-500' }, { id: 'linear', name: 'MX Red', color: 'bg-red-500' }, { id: 'tactile', name: 'MX Brown', color: 'bg-amber-600' }].map((sw) => (
                         <button key={sw.id} onClick={() => { setSelectedSwitch(sw.id as SwitchType); setMode('switch'); }} className={clsx("w-full p-3 rounded-xl border flex items-center gap-4 transition-all", selectedSwitch === sw.id && mode === 'switch' ? "bg-white/10 border-white/20 shadow-lg" : "bg-transparent border-white/5")}>
                            <div className={clsx("w-10 h-10 rounded-lg shadow-lg flex-shrink-0", sw.color)} />
                            <div className="text-left flex-1"><div className="font-bold text-white text-sm">{sw.name}</div></div>
                         </button>
                     ))}
                </div>
            </section>
            {/* COLORS */}
            <section className="space-y-4">
                 <div className="flex items-center gap-2 text-pink-400 font-bold text-xs uppercase tracking-widest"><Palette className="w-4 h-4" /> KEYCAPS</div>
                 <div className="grid grid-cols-3 gap-1 bg-white/5 p-1 rounded-lg">
                    {PROFILES.map(p => (
                        <button key={p.id} onClick={() => setActiveProfile(p.id)} disabled={isLowProfileCase && p.height === 'high'} className={clsx("text-[10px] py-1.5 rounded transition-all", activeProfile === p.id ? "bg-white text-black font-bold" : "text-slate-400", isLowProfileCase && p.height === 'high' && "opacity-20")}>{p.name.split(' ')[0]}</button>
                    ))}
                 </div>
                 <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-4">
                     <input type="color" value={selectedColor} onChange={(e) => { setSelectedColor(e.target.value); setMode('paint'); }} className="w-10 h-10 cursor-pointer p-0 border-none bg-transparent" />
                     <div className="font-bold text-white text-sm">Custom Color</div>
                 </div>
            </section>
        </div>
        <div className="p-8 border-t border-white/10 bg-black/40 backdrop-blur-xl">
             <div className="flex justify-between items-end mb-4"><div className="text-sm text-slate-400">Total Price</div><div className="text-3xl font-black text-white tracking-tight">${totalPrice}</div></div>
             <button onClick={() => setIsCheckoutOpen(true)} className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg flex items-center justify-center gap-2"><ShoppingCart className="w-5 h-5" /><span>Add to Cart</span></button>
        </div>
      </div>
    </div>
  );
}