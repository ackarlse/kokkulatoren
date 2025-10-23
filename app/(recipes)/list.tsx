import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Link, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { tablesDB, config } from "@/lib/appwrite";




export default function Recipes() {
  const [recipes, setRecipes] = useState<Array<{ id: string; title: string }>>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const getData = async()=>{
    try{
      setLoading(true);
      const tableId = config.table?.recipes || config.col?.recipes;
      if (!config.db || !tableId) {
        throw new Error("Missing databaseId/tableId. Set EXPO_PUBLIC_APPWRITE_DATABASE_ID and EXPO_PUBLIC_APPWRITE_TABLE_RECIPES_ID in .env");
      }
      const response: any = await tablesDB.listRows({
        databaseId: String(config.db),
        tableId: String(tableId),
        // queries: [] // optional
      });
      const rows = response?.rows ?? response?.documents ?? [];
      const total = response?.total ?? rows.length;
      const mapped = rows.map((r: any) => ({
        id: (r.$id as string) || String(r.id || r._id || Math.random()),
        title: (r.title as string) || (r.name as string) || (r.Title as string) || '(untitled)'
      }));
      setRecipes(mapped);
      console.log("Total:", );
    }
    catch(err){
      const message = err && typeof err === 'object' && 'message' in err ? String((err as any).message) : String(err);
      setError(message);
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { 
    getData();
  }, []);
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Oppskrifter</Text>
        {loading && <Text style={styles.subtle}>Laster oppskrifter...</Text>}


        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
          style={styles.list}
          renderItem={({ item }) => (
            <View>
              <Link href={`/recipes/${item.title}`}>
                <Text style={styles.sectionTitle}>{item.title}</Text>
              </Link>
            </View>
          )}
        />
       
  
        <Link href="/(recipes)/add" style={styles.link}>
          <Text style={styles.linkText}>Legg til ny oppskrift</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: '#000',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#fff",
  },
  subtle: {
    color: '#ccc',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 15,
    marginBottom: 10,
    color: "#002266",
  },
  list: {
    width: "100%",
    marginBottom: 15,
  },
  link: {
    backgroundColor: "#002266",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
    width: "100%",
  },
  linkText: {
    color: "white",
    fontWeight: "bold",
  },
});
