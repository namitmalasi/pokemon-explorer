import { useEffect, useState } from "react";
import Header from "./components/Header";
import PokemonGrid from "./components/PokemonGrid";
import {
  getPokemonList,
  getPokemon,
  getPokemonByType,
} from "./services/pokemonApi";
import Loader from "./components/Loader";
import useDebounce from "./hooks/useDebounce";
import TypeFilter from "./components/TypeFilter";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [selectedType, setSelectedType] = useState("all");

  const LIMIT = 20;

  const debouncedSearch = useDebounce(search, 500);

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

  const searchPokemon = async (name) => {
    try {
      setLoading(true);
      setError("");

      const result = await getPokemon(name);

      setPokemon([result]);
      setHasMore(false);
    } catch (err) {
      setPokemon([]);
      setError("Pokémon not found. Try searching for another Pokémon.");
    } finally {
      setLoading(false);
    }
  };

  const handleTypeChange = async (type) => {
    setSelectedType(type);
    setSearch("");
    setError("");

    if (type === "all") {
      loadPokemon();
      return;
    }

    try {
      setLoading(true);

      const data = await getPokemonByType(type);

      const firstTwenty = data.pokemon.slice(0, 20);

      const detailedPokemon = await Promise.all(
        firstTwenty.map((item) => getPokemon(item.pokemon.name)),
      );

      setPokemon(detailedPokemon);
      setHasMore(data.pokemon.length > 20);
      setOffset(20);
    } catch (err) {
      setPokemon([]);
      setError("Unable to load Pokémon for this type.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPokemon();
  }, []);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      if (selectedType === "all") {
        loadPokemon();
      } else {
        handleTypeChange(selectedType);
      }

      return;
    }

    searchPokemon(debouncedSearch.trim());
  }, [debouncedSearch]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header search={search} setSearch={setSearch} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <TypeFilter
          selectedType={selectedType}
          onTypeChange={handleTypeChange}
        />
        {error ? (
          <div className="py-20 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-2xl">
              🔍
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              {debouncedSearch ? "Pokémon not found" : "Something went wrong"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              {error}
            </p>

            <button
              onClick={() => {
                if (debouncedSearch) {
                  searchPokemon(debouncedSearch);
                } else {
                  loadPokemon();
                }
              }}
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
              pokemon={pokemon}
              onPokemonClick={(item) => console.log(item)}
            />

            {hasMore && !debouncedSearch && !loadingMore && (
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
