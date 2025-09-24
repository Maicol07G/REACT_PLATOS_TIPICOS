import React from "react";
import {
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const categories = [
  {
    id: 1,
    name: "🥦 Vegetariana",
    description:
      "La comida vegetariana excluye la carne, el pollo y el pescado, pero permite otros productos de origen animal como huevos, lácteos y miel. Se basa principalmente en frutas, verduras, cereales, legumbres, frutos secos y semillas. Es una alimentación muy variada y rica en nutrientes, ideal para quienes buscan reducir el consumo de carne sin dejar de lado otros alimentos tradicionales.",
  },
  {
    id: 2,
    name: "🌱 Vegana",
    description:
      "La cocina vegana elimina completamente los productos de origen animal: carne, pescado, lácteos, huevos y miel. Se centra únicamente en alimentos vegetales como legumbres, cereales, frutas, verduras, frutos secos y semillas. Además de ser un estilo de vida ético en relación con los animales, muchas recetas veganas son creativas, coloridas y muy nutritivas.",
  },
  {
    id: 3,
    name: "🍗 Carnes",
    description:
      "La categoría de carnes incluye recetas elaboradas con pollo, res, cerdo, cordero, pescado y otros tipos de proteína animal. Son comidas que varían según la cultura: desde un asado argentino hasta un estofado europeo o parrilladas al estilo americano. La carne es una fuente importante de proteínas y minerales, y suele ser protagonista en celebraciones y platos típicos de muchas regiones.",
  },
  {
    id: 4,
    name: "🍞 Sin Gluten",
    description:
      "La comida sin gluten está pensada para personas con intolerancia o enfermedad celíaca, pero también es consumida por quienes buscan una dieta más ligera. Se elabora sin trigo, cebada, centeno ni avena (a menos que sea certificada sin gluten). En su lugar se usan harinas como arroz, maíz, quinoa o almendra, lo que permite crear panes, postres y platos tradicionales adaptados.",
  },
  {
    id: 5,
    name: "⚡ Rápida",
    description:
      "Las recetas rápidas son ideales para el ritmo acelerado del día a día. Se preparan en pocos minutos y requieren ingredientes sencillos. Van desde sándwiches, ensaladas o pastas hasta recetas en sartén o microondas. Son la opción perfecta para quienes no tienen mucho tiempo pero quieren comer rico, variado y nutritivo sin complicarse en la cocina.",
  },
  {
    id: 6,
    name: "🍰 Postres",
    description:
      "Los postres son el toque dulce al final de cada comida o la excusa perfecta para una tarde especial. Incluyen pasteles, galletas, helados, flanes, chocolates y más. Cada cultura tiene su repertorio: desde un tiramisú italiano, una tarta de manzana americana hasta un tres leches latinoamericano. Suelen combinar sabores dulces, frutales o cremosos para deleitar a todos.",
  },
];

export default function ExploreScreen() {
  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.header}>🍴 Explorar por Categorías</Text>

        <FlatList
          data={categories}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <Text style={styles.category}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
            </TouchableOpacity>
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
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#fff",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  category: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  desc: {
    fontSize: 16,
    color: "#333",
    textAlign: "justify",
  },
});
