// src/lib/appwrite.ts
import { Client, Databases, Storage } from 'appwrite';

// --- replace with your actual values ---
const endpoint = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || 'http://localhost/v1';
const appId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || 'your-project-id';
// ----------------------------------------

export const client = new Client()
  .setEndpoint(endpoint)
  .setProject(appId);

// Export the services you need
export const databases = new Databases(client);
export const storage = new Storage(client);

export default client;