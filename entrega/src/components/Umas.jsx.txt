import { umas } from '../data/umas.js';

// Color de la cabecera de la tarjeta según la distancia (el texto también lo dice)
const colorDistancia = {
  Sprint: 'bg-oro text-tinta',
  Milla: 'bg-cesped text-white',
  Media: 'bg-rosa text-white',
  Larga: 'bg-tinta text-pista dark:bg-niebla dark:text-noche',
};

export default function Umas() {
  return (
    <section id="umas" className="mx-auto max-w-6xl px-4 py-seccion md:px-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-3xl md:text-4xl">Las umas</h2>
        <p className="text-tinta-suave dark:text-niebla">Ocho corredoras, cuatro distancias.</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {umas.map((uma) => (
          <article
            key={uma.dorsal}
            className="group overflow-hidden rounded-card border-2 border-tinta bg-papel transition hover:-translate-y-1 hover:shadow-dorsal dark:border-niebla/40 dark:bg-noche-papel dark:hover:shadow-none"
          >
            <div className={`flex items-center justify-between px-5 py-3 font-bold ${colorDistancia[uma.distancia]}`}>
              <span>{uma.distancia}</span>
              <span className="font-display text-2xl">{uma.dorsal}</span>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-extrabold group-hover:text-rosa dark:group-hover:text-rosa-claro">
                {uma.nombre}
              </h3>
              <p className="mt-1 text-sm text-tinta-suave dark:text-niebla">Estilo: {uma.estilo}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
