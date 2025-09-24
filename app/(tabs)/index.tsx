import React from "react";
import { FlatList, Image, ImageBackground, StyleSheet, Text, View } from "react-native";

const dishes = [
  {
    id: 1,
    name: "🥘 Paella (España)",
    description: "Arroz con mariscos, pollo y verduras, típico de la región de Valencia.",
    image: "https://st2.depositphotos.com/1868949/7446/i/450/depositphotos_74469503-stock-photo-spanish-seafood-paella.jpg",
  },
  {
    id: 2,
    name: "🍝 Pasta Carbonara (Italia)",
    description: "Espaguetis con salsa cremosa de huevo, queso, panceta y pimienta negra.",
    image: "https://media.istockphoto.com/id/181836969/es/foto/pasta-carbonara.jpg?s=612x612&w=0&k=20&c=ipbKsIhdmfm38EzAj5vhoEqvKlGElR7NBElp4cDSWPw=",
  },
  {
    id: 3,
    name: "🍣 Sushi (Japón)",
    description: "Arroz avinagrado acompañado de pescado fresco, algas y vegetales.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/60/Sushi_platter.jpg",
  },
  {
    id: 4,
    name: "🌮 Tacos (México)",
    description: "Tortillas rellenas de carne, pollo o vegetales con cebolla, cilantro y salsa.",
    image: "https://img.freepik.com/foto-gratis/primer-plano-deliciosos-tacos_23-2150831025.jpg?semt=ais_hybrid&w=740",
  },
  {
    id: 5,
    name: "🥩 Asado (Argentina)",
    description: "Carne a la parrilla cocinada lentamente y acompañada de chimichurri.",
    image: "https://www.shutterstock.com/image-photo/barbeque-bbq-meat-cooking-on-600nw-2477898003.jpg",
  },
  {
    id: 6,
    name: "🥟 Dumplings (China)",
    description: "Masa rellena de carne o verduras, cocida al vapor, hervida o frita.",
    image: "https://www.shutterstock.com/image-photo/gyoza-dumplings-snack-soy-sauce-260nw-1445163674.jpg",
  },
  {
    id: 7,
    name: "🥘 Curry (India)",
    description: "Plato especiado a base de pollo, cordero o vegetales, acompañado con arroz o pan naan.",
    image: "https://media.istockphoto.com/id/1130228942/es/foto/indio-dal-lentejas-sopa-india-tradicional-dhal-indio-picante-de-curry-de-especias-hierbas.jpg?s=612x612&w=0&k=20&c=4QxrBDR9tZKeKn4yptBz_gZDHxUwuCeUr7fufYFVmhQ=",
  },
  {
    id: 8,
    name: "🍲 Borscht (Rusia/Ucrania)",
    description: "Sopa tradicional de remolacha servida caliente o fría, con crema agria.",
    image: "https://www.shutterstock.com/image-photo/traditional-ukrainian-russian-borscht-bowl-600nw-2130953357.jpg",
  },
  {
    id: 9,
    name: "🥙 Kebab (Turquía)",
    description: "Carne asada servida en brochetas o dentro de pan pita con vegetales.",
    image: "https://img.pikbest.com/wp/202408/doner-kebab-delectable-shawarma-served-with-rustic-potatoes-and-cabbage-on-a-textured-wooden-background_9940579.jpg!w700wp",
  },
  {
    id: 10,
    name: "🥘 Moussaka (Grecia)",
    description: "Plato al horno con capas de berenjena, carne molida y salsa bechamel.",
    image: "https://media.istockphoto.com/id/531480246/es/foto/griego-moussaka-cazuela-con-eggplants.jpg?s=612x612&w=0&k=20&c=-GLnR4XoR0CJ9_7xFcP8yVlZvwNoB9fz3N9-J1_Rpgc=",
  },
];

export default function IndexScreen() {
  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836", // fondo bonito
      }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.header}>🌍 PLATOS TIPICOS</Text>

        <FlatList
          data={dishes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          )}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)", // capa oscura para contraste
    padding: 15,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#fff", // blanco para que resalte
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
    textAlign: "center",
    color: "#000",
  },
  description: {
    fontSize: 18, // más grande para que se lea bien
    textAlign: "center",
    color: "#333",
  },
});
