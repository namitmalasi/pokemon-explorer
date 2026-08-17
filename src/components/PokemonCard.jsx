import { Heart } from "lucide-react";

const typeColors = {
  fire: "bg-orange-100 text-orange-700",
  water: "bg-blue-100 text-blue-700",
  grass: "bg-green-100 text-green-700",
  electric: "bg-yellow-100 text-yellow-700",
  psychic: "bg-pink-100 text-pink-700",
  ice: "bg-cyan-100 text-cyan-700",
  dragon: "bg-indigo-100 text-indigo-700",
  dark: "bg-slate-200 text-slate-700",
  ghost: "bg-purple-100 text-purple-700",
  fairy: "bg-pink-100 text-pink-700",
  fighting: "bg-red-100 text-red-700",
  poison: "bg-purple-100 text-purple-700",
  ground: "bg-amber-100 text-amber-700",
  rock: "bg-stone-200 text-stone-700",
  bug: "bg-lime-100 text-lime-700",
  flying: "bg-sky-100 text-sky-700",
  normal: "bg-gray-100 text-gray-700",
  steel: "bg-slate-200 text-slate-700",
};

function PokemonCard({ pokemon, onClick }) {
  const primaryType = pokemon.types[0].type.name;

  return (
    <article
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-400">
          #{String(pokemon.id).padStart(3, "0")}
        </span>

        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="rounded-full p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
          aria-label={`Favorite ${pokemon.name}`}
        >
          <Heart size={18} />
        </button>
      </div>

      <div className="mt-4 flex h-48 items-center justify-center rounded-xl bg-slate-50">
        <img
          src={
            pokemon.sprites.other?.["official-artwork"]?.front_default ||
            pokemon.sprites.front_default
          }
          alt={pokemon.name}
          className="h-40 w-40 object-contain transition duration-300 group-hover:scale-110"
        />
      </div>

      <div className="mt-5">
        <h2 className="text-xl font-bold capitalize text-slate-900">
          {pokemon.name}
        </h2>

        <div className="mt-3 flex flex-wrap gap-2">
          {pokemon.types.map((type) => (
            <span
              key={type.type.name}
              className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                typeColors[type.type.name] || "bg-slate-100 text-slate-700"
              }`}
            >
              {type.type.name}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default PokemonCard;
