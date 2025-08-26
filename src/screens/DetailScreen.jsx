import React, { useEffect, useState } from "react";
import { ScrollView, Image, View, Text, TextInput, Button } from "react-native";
import Loader from "../components/Loader";
import { fetchPokemonDetails, updatePokemon } from "../api/fakePokemonApi";

export default function DetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editName, setEditName] = useState("");

  const loadPokemon = async () => {
    setLoading(true);
    const data = await fetchPokemonDetails(id);
    setPokemon(data);
    setEditName(data.name);
    setLoading(false);
  };

  useEffect(() => { loadPokemon(); }, [id]);

  const handleUpdate = async () => {
    await updatePokemon(id, editName.toLowerCase());
    loadPokemon();
  };

  if (loading) return <Loader />;

  return (
    <ScrollView contentContainerStyle={{ padding: 20, alignItems: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 10 }}>{pokemon.name.toUpperCase()}</Text>
      <Image source={{ uri: pokemon.sprites.front_default }} style={{ width: 150, height: 150, marginBottom: 10 }} />
      <Text style={{ fontSize: 18 }}>Height: {pokemon.height}</Text>
      <Text style={{ fontSize: 18 }}>Weight: {pokemon.weight}</Text>
      <Text style={{ fontSize: 18 }}>Types: {pokemon.types.map(t => t.type.name).join(", ")}</Text>

      <TextInput
        value={editName}
        onChangeText={setEditName}
        style={{ borderWidth: 1, width: "80%", marginVertical: 10, padding: 5 }}
      />
      <Button title="Actualizar nombre" onPress={handleUpdate} />
    </ScrollView>
  );
}
