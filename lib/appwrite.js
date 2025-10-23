import { Client, Databases, TablesDB } from "appwrite";

// IMPORTANT: Never include API keys/secrets in client-side code.
// Use Expo public env vars for endpoint/project and real IDs for database/collection.
const config = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
    db: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID, // databaseId
    // Legacy collections (pre-Tables)
    col: {
        recipes: process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_RECIPES_ID, // collectionId
    },
    // New Tables API (Appwrite 2.0+)
    table: {
        recipes: process.env.EXPO_PUBLIC_APPWRITE_TABLE_RECIPES_ID || process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_RECIPES_ID,
    },
};

const client = new Client()
    .setEndpoint(String(config.endpoint))
    .setProject(String(config.projectId));

// Services from the Web/React Native SDK
const databases = new Databases(client);
const tablesDB = new TablesDB(client);

// config already includes both col.* and table.* ids

export { client, databases, tablesDB, config };
