import { useEffect, useState } from "react";
import Header from "./components/Header";
import PokemonGrid from "./components/PokemonGrid";
import { getPokemonList, getPokemon } from "./services/pokemonApi";
import Loader from "./components/Loader";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const LIMIT = 20;

  const loadPokemon = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPokemonList(LIMIT, 0);

      const detailedPokemon = await Promise.all(
        data.results.map((item) => getPokemon(item.name)),
      );

      setPokemon(detailedPokemon);
      setOffset(LIMIT);
      setHasMore(Boolean(data.next));
    } catch (err) {
      setError("Something went wrong while loading Pokémon.");
    } finally {
      setLoading(false);
    }
  };

  const loadMorePokemon = async () => {
    try {
      setLoadingMore(true);
      setError("");

      const data = await getPokemonList(LIMIT, offset);

      const detailedPokemon = await Promise.all(
        data.results.map((item) => getPokemon(item.name)),
      );

      setPokemon((prev) => [...prev, ...detailedPokemon]);

      setOffset((prev) => prev + LIMIT);
      setHasMore(Boolean(data.next));
    } catch (err) {
      setError("Unable to load more Pokémon. Please try again.");
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    loadPokemon();
  }, []);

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
          <Loader />
        ) : (
          <>
            <PokemonGrid
              pokemon={filteredPokemon}
              onPokemonClick={(item) => console.log(item)}
            />

            {hasMore && !search && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={loadMorePokemon}
                  disabled={loadingMore}
                  className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingMore ? "Loading..." : "Load More Pokémon"}
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
