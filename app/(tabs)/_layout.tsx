import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "COMIDAS TIPICAS A NIVEL MUNDIAL", 
           headerTitleAlign: "center",
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "TIPOS DE COMIDA", 
           headerTitleAlign: "center",
        }}
      />
    </Tabs>
  );
}