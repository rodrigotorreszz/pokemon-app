import React from "react";
import { TouchableOpacity, View, Text, Image, StyleSheet } from "react-native";

export default function PokemonCard({ pokemon, onPress }) {
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${getIdFromUrl(pokemon.url)}.png`;

  function getIdFromUrl(url) {
    const parts = url.split("/");
    return parts[parts.length - 2];
  }

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 10,
    margin: 5,
    borderRadius: 10,
    alignItems: "center",
    width: 100,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 80,
    height: 80,
  },
  name: {
    marginTop: 5,
    fontWeight: "bold",
  },
});
