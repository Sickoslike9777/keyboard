export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-[#050505] z-0" />
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-gradient-to-r from-white via-blue-200 to-blue-600 bg-clip-text text-transparent">
            WE BUILD <br /> THE FEELING.
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed">
            Мы не просто продаем клавиатуры. Мы создаем инструменты, которые становятся продолжением ваших рук. 
            Каждый клик, каждый звук — это симфония инженерии.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Свитчей в наличии", value: "50+", desc: "От линейных до кликающих" },
            { label: "Счастливых клиентов", value: "10k", desc: "Геймеры по всему миру" },
            { label: "Качество сборки", value: "100%", desc: "Ручная смазка и тюнинг" },
          ].map((stat, i) => (
            <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors">
              <div className="text-4xl font-black text-blue-500 mb-2">{stat.value}</div>
              <div className="text-lg font-bold text-white mb-1">{stat.label}</div>
              <div className="text-sm text-slate-400">{stat.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-blue-900/10 border-y border-white/5">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">Наша Миссия</h2>
            <p className="text-slate-300 text-lg">
                В мире дешевого пластика мы выбираем авиационный алюминий. В мире тишины мы выбираем благородный "Thock". 
                Наша цель — дать каждому геймеру и программисту клавиатуру, которую не захочется отпускать.
            </p>
         </div>
      </section>
    </main>
  );
}