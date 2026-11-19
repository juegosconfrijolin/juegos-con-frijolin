
export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf1] text-slate-800">
      <header className="flex items-center justify-between bg-white px-6 py-5 shadow-sm">
        <span className="text-xl font-black text-orange-600">
          🫘 Juegos con Frijolín
        </span>
        <span className="text-sm font-semibold text-slate-500">
          ¡Diversión para todos!
        </span>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <div className="mb-6 text-8xl">🫘</div>

        <h1 className="mb-5 text-5xl font-black text-orange-600">
          ¡Hola! Soy Frijolín
        </h1>

        <p className="mb-9 text-xl">
          ¡Bienvenido a un mundo lleno de juegos, colores y diversión!
        </p>

        <a
          href="#juegos"
          className="inline-block rounded-full bg-orange-500 px-12 py-5 text-xl font-bold text-white shadow-lg hover:bg-orange-600"
        >
          🎮 ¡Vamos a jugar!
        </a>
      </section>

      <section id="juegos" className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="mb-10 text-center text-3xl font-black">
          Nuestros juegos
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { emoji: "🎴", name: "Lotería con Frijolín", status: "En construcción" },
            { emoji: "🧠", name: "Memorama", status: "Próximamente" },
            { emoji: "🧩", name: "Rompecabezas", status: "Próximamente" },
          ].map((game) => (
            <div
              key={game.name}
              className="rounded-3xl bg-white p-8 text-center shadow-md"
            >
              <div className="mb-5 text-6xl">{game.emoji}</div>
              <h3 className="mb-4 text-xl font-bold">{game.name}</h3>
              <p className="rounded-full bg-orange-100 px-4 py-2 font-semibold text-orange-700">
                {game.status}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-white p-6 text-center text-sm text-slate-500">
        © 2026 Juegos con Frijolín
      </footer>
    </main>
  );
}
