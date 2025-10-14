import { useEffect, useState } from "react";
import { Text, TextInput, View, FlatList, TouchableOpacity } from "react-native";

export default function Add() {
  
  type Ingredient = {
    id: string,
    foodName: string,
    unit?: string,
    quantity?: number
  };

  
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  
  const [search, setSearch] = useState<string>("");
  
  const [filtered, setFiltered] = useState<Ingredient[]>([]);

  const fetchFoodGroup = async () => {
    try {
      const resultat = await fetch('https://www.matvaretabellen.no/api/nb/foods.json');
      const data = await resultat.json();
 
      const foodsArray = Array.isArray(data) ? data : data.foods;
      
      setIngredients(foodsArray);
      setFiltered(foodsArray);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchFoodGroup();
  }, []);


  useEffect(() => {
    if (search.length === 0) {
      setFiltered(ingredients);
    } else {
      setFiltered(
        ingredients.filter((item) =>
          item.foodName.toLowerCase().includes(search.toLowerCase())
        )
      );
       console.log(filtered);
    }

  }, [search, ingredients]);
     

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>Lag oppskrift</Text>
      <TextInput
        placeholder="Søk etter ingrediens"
        value={search}
        onChangeText={setSearch}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 8,
          marginVertical: 12,
        }}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <Text>{item.foodName}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
