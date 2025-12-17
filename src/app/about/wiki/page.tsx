import { Cpu, Box, Palette } from "lucide-react";

export default function WikiPage() {
  return (
    <main className="min-h-screen bg-[#050505] p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black text-white mb-2">База Знаний</h1>
        <p className="text-slate-400 mb-12">Разбираемся в анатомии идеальной клавиатуры.</p>

        <div className="grid gap-16">
          
          {/* Section: Switches */}
          <section>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-blue-600 text-white"><Cpu /></div>
                <h2 className="text-2xl font-bold text-white">Механические Свитчи</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#121212] p-6 rounded-2xl border-t-4 border-red-500 hover:transform hover:-translate-y-1 transition-all">
                    <h3 className="text-xl font-bold text-white mb-2">Linear (Red)</h3>
                    <p className="text-sm text-slate-400 mb-4">Гладкий ход без щелчка. Идеально для быстрых игр (FPS, MOBA).</p>
                    <div className="w-full h-32 bg-gradient-to-br from-red-500/20 to-transparent rounded-xl flex items-center justify-center text-red-500 font-mono text-xs">NO BUMP</div>
                </div>
                <div className="bg-[#121212] p-6 rounded-2xl border-t-4 border-blue-500 hover:transform hover:-translate-y-1 transition-all">
                    <h3 className="text-xl font-bold text-white mb-2">Clicky (Blue)</h3>
                    <p className="text-sm text-slate-400 mb-4">Громкий щелчок и тактильная отдача. Для тех, кто любит печатать.</p>
                    <div className="w-full h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-xl flex items-center justify-center text-blue-500 font-mono text-xs">CLICKY SOUND</div>
                </div>
                <div className="bg-[#121212] p-6 rounded-2xl border-t-4 border-amber-600 hover:transform hover:-translate-y-1 transition-all">
                    <h3 className="text-xl font-bold text-white mb-2">Tactile (Brown)</h3>
                    <p className="text-sm text-slate-400 mb-4">Золотая середина. Есть тактильный бугорок, но без лишнего шума.</p>
                    <div className="w-full h-32 bg-gradient-to-br from-amber-600/20 to-transparent rounded-xl flex items-center justify-center text-amber-600 font-mono text-xs">TACTILE BUMP</div>
                </div>
            </div>
          </section>

          {/* Section: Cases */}
          <section>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-purple-600 text-white"><Box /></div>
                <h2 className="text-2xl font-bold text-white">Материалы Корпуса</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="group relative overflow-hidden rounded-2xl h-64 bg-slate-800">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                    <div className="absolute bottom-0 left-0 p-8 z-20">
                        <h3 className="text-2xl font-bold text-white">Алюминий</h3>
                        <p className="text-slate-300 mt-2">Тяжелый, премиальный, гасит вибрации. Звук становится более высоким и звонким (Ping).</p>
                    </div>
                    {/* Декор фона */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-600/20 to-transparent opacity-50" />
                 </div>
                 <div className="group relative overflow-hidden rounded-2xl h-64 bg-slate-900 border border-blue-500/30">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                    <div className="absolute bottom-0 left-0 p-8 z-20">
                        <h3 className="text-2xl font-bold text-white">Акрил (Acrylic)</h3>
                        <p className="text-slate-300 mt-2">Полупрозрачный пластик. Идеален для RGB подсветки. Дает более глухой и глубокий звук (Thock).</p>
                    </div>
                    <div className="absolute inset-0 bg-blue-600/10 animate-pulse" />
                 </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}