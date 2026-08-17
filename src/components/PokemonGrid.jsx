import PokemonCard from "./PokemonCard";

function PokemonGrid({ pokemon, onPokemonClick }) {
  if (!pokemon.length) {
    return (
      <div className="py-20 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">
          🔍
        </div>

        <h2 className="text-xl font-bold text-slate-900">No Pokémon found</h2>

        <p className="mt-2 text-sm text-slate-500">
          Try searching for a different Pokémon.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {pokemon.map((item) => (
        <PokemonCard
          key={item.id}
          pokemon={item}
          onClick={() => onPokemonClick(item)}
        />
      ))}
    </div>
  );
}

export default PokemonGrid;
