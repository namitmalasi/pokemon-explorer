const API_URL = "https://pokeapi.co/api/v2";

export const getPokemonList = async (limit = 20, offset = 0) => {
  const response = await fetch(
    `${API_URL}/pokemon?limit=${limit}&offset=${offset}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Pokémon");
  }

  return response.json();
};

export const getPokemon = async (nameOrId) => {
  const response = await fetch(
    `${API_URL}/pokemon/${nameOrId.toString().toLowerCase()}`,
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Pokémon not found");
    }

    throw new Error("Failed to fetch Pokémon");
  }

  return response.json();
};

export const getPokemonByType = async (type) => {
  const response = await fetch(`${API_URL}/type/${type}`);

  if (!response.ok) {
    throw new Error("Failed to fetch Pokémon by type");
  }

  return response.json();
};
