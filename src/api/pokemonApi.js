const BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemons = async (limit = 20, offset = 0) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log("Pokemons:", data.results);
    return data.results;
  } catch (error) {
    console.error("Error fetching Pokemons:", error.message);
    return [];
  }
};

export const fetchPokemonDetails = async (name) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${name}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log("Pokemon details:", data);
    return data;
  } catch (error) {
    console.error("Error fetching Pokemon details:", error.message);
    return null;
  }
};
