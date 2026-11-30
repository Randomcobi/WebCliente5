import { useState } from 'react';

const enlaces = [
  { href: '#como-se-juega', texto: 'Cómo se juega' },
  { href: '#umas', texto: 'Umas' },
  { href: '#carreras', texto: 'Carreras' },
];

export default function Header() {
  const [oscuro, setOscuro] = useState(false);

  function cambiarTema() {
    setOscuro(!oscuro);
    document.documentElement.classList.toggle('dark');
  }

  return (
    <header className="sticky top-0 z-10 border-b-2 border-tinta bg-pista/90 backdrop-blur dark:border-niebla/30 dark:bg-noche/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a href="#" className="font-display text-xl text-rosa dark:text-rosa-claro">
          Tracen<span className="text-tinta dark:text-pista">Academy</span>
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 font-bold md:flex">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  className="rounded-sm underline-offset-4 hover:text-rosa hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-rosa dark:hover:text-rosa-claro"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={cambiarTema}
            aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="size-11 cursor-pointer rounded-full border-2 border-tinta bg-oro text-lg text-tinta transition hover:rotate-12 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-rosa dark:border-pista"
          >
            {oscuro ? '☀' : '☾'}
          </button>
        </div>
      </nav>
    </header>
  );
}
