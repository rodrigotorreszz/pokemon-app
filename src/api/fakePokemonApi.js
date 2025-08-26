// fakePokemonApi.js
export const fakePokemons = [
    { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
    { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
    { name: "venusaur", url: "https://pokeapi.co/api/v2/pokemon/3/" },
    { name: "charmander", url: "https://pokeapi.co/api/v2/pokemon/4/" },
    { name: "charmeleon", url: "https://pokeapi.co/api/v2/pokemon/5/" },
    { name: "charizard", url: "https://pokeapi.co/api/v2/pokemon/6/" },
    { name: "squirtle", url: "https://pokeapi.co/api/v2/pokemon/7/" },
    { name: "wartortle", url: "https://pokeapi.co/api/v2/pokemon/8/" },
    { name: "blastoise", url: "https://pokeapi.co/api/v2/pokemon/9/" },
    { name: "pikachu", url: "https://pokeapi.co/api/v2/pokemon/25/" }
  ];
  
  export const fetchPokemons = async () => {
    // Simula un delay como si fuera fetch real
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(fakePokemons);
      }, 500);
    });
  };
  
  export const fetchPokemonDetails = async (name) => {
    // Busca en la lista simulada y agrega datos falsos
    const pokemon = fakePokemons.find(p => p.name === name);
    if (!pokemon) return null;
  
    return {
      ...pokemon,
      height: Math.floor(Math.random() * 10) + 1,
      weight: Math.floor(Math.random() * 100) + 10,
      types: [{ type: { name: "electric" } }],
      sprites: {
        front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${getIdFromUrl(pokemon.url)}.png`
      }
    };
  };
  
  function getIdFromUrl(url) {
    const parts = url.split("/");
    return parts[parts.length - 2];
  }
  let fakePokemons = [
    { id: 1, name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
    { id: 2, name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
    { id: 3, name: "venusaur", url: "https://pokeapi.co/api/v2/pokemon/3/" },
    { id: 4, name: "charmander", url: "https://pokeapi.co/api/v2/pokemon/4/" },
    { id: 25, name: "pikachu", url: "https://pokeapi.co/api/v2/pokemon/25/" }
  ];
  
  // --- READ ---
  export const fetchPokemons = async () => {
    return new Promise((resolve) => setTimeout(() => resolve(fakePokemons), 300));
  };
  
  export const fetchPokemonDetails = async (id) => {
    const pokemon = fakePokemons.find(p => p.id === id);
    if (!pokemon) return null;
  
    return {
      ...pokemon,
      height: Math.floor(Math.random() * 10) + 1,
      weight: Math.floor(Math.random() * 100) + 10,
      types: [{ type: { name: "electric" } }],
      sprites: {
        front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`
      }
    };
  };
  
  // --- CREATE ---
  export const createPokemon = async (name) => {
    const newId = fakePokemons.length ? Math.max(...fakePokemons.map(p => p.id)) + 1 : 1;
    const newPokemon = {
      id: newId,
      name,
      url: `https://pokeapi.co/api/v2/pokemon/${newId}/`
    };
    fakePokemons.push(newPokemon);
    return newPokemon;
  };
  
  // --- UPDATE ---
  export const updatePokemon = async (id, name) => {
    const index = fakePokemons.findIndex(p => p.id === id);
    if (index === -1) return null;
  
    fakePokemons[index].name = name;
    return fakePokemons[index];
  };
  
  // --- DELETE ---
  export const deletePokemon = async (id) => {
    const index = fakePokemons.findIndex(p => p.id === id);
    if (index === -1) return false;
  
    fakePokemons.splice(index, 1);
    return true;
  };
    