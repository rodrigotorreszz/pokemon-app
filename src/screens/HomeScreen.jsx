import React, { useEffect, useState } from "react";
import { FlatList, View, TextInput, Button } from "react-native";
import PokemonCard from "../components/PokemonCard";
import Loader from "../components/Indicadordecarga";
import { fetchPokemons, createPokemon, deletePokemon } from "../api/fakePokemonApi";

export default function HomeScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");

  const loadPokemons = async () => {
    setLoading(true);
    const data = await fetchPokemons();
    setPokemons(data);
    setLoading(false);
  };

  useEffect(() => { loadPokemons(); }, []);

  const handleAdd = async () => {
    if (!newName) return;
    await createPokemon(newName.toLowerCase());
    setNewName("");
    loadPokemons();
  };

  const handleDelete = async (id) => {
    await deletePokemon(id);
    loadPokemons();
  };

  if (loading) return <Loader />;

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <View style={{ flexDirection: "row", marginBottom: 10 }}>
        <TextInput
          placeholder="Nuevo Pokémon"
          value={newName}
          onChangeText={setNewName}
          style={{ borderWidth: 1, flex: 1, marginRight: 5, padding: 5 }}
        />
        <Button title="Agregar" onPress={handleAdd} />
      </View>

      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() => navigation.navigate("Detail", { id: item.id })}
            onLongPress={() => handleDelete(item.id)} // Borra con long press
          />
        )}
      />
    </View>
  );
}
