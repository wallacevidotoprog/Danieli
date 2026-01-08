export function Header() {
  return (
    <header
      className="
        relative
        min-h-[80vh]
        flex
        items-center
        justify-center
        text-white
        bg-cover
        bg-center
      "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-teal-900/80"></div>

      {/* Conteúdo */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Danieli Simões
        </h2>

        <p className="text-xl md:text-2xl text-emerald-100 mb-10 max-w-2xl mx-auto">
          Especialista em Soluções Digitais e Design
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          {["PowerPoint", "Excel", "Formatação", "Digitação"].map((item) => (
            <span
              key={item}
              className="
                bg-white/20
                backdrop-blur-md
                px-5
                py-2
                rounded-full
                text-sm
                font-medium
                hover:bg-white/30
                transition
              "
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
