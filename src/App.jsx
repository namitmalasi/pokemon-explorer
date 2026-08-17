import { useEffect, useState } from "react";
import Header from "./components/Header";
import PokemonGrid from "./components/PokemonGrid";
import { getPokemonList, getPokemon } from "./services/pokemonApi";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPokemon();
  }, []);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPokemonList(20, 0);

      const detailedPokemon = await Promise.all(
        data.results.map((item) => getPokemon(item.name)),
      );

      setPokemon(detailedPokemon);
    } catch (err) {
      setError("Something went wrong while loading Pokémon.");
    } finally {
      setLoading(false);
    }
  };

  const filteredPokemon = pokemon.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Header search={search} setSearch={setSearch} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error ? (
          <div className="py-20 text-center">
            <h2 className="text-xl font-bold text-slate-900">
              Something went wrong
            </h2>

            <p className="mt-2 text-slate-500">{error}</p>

            <button
              onClick={loadPokemon}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        ) : loading ? (
          <div className="py-20 text-center text-slate-500">
            Loading Pokémon...
          </div>
        ) : (
          <PokemonGrid
            pokemon={filteredPokemon}
            onPokemonClick={(item) => console.log(item)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
