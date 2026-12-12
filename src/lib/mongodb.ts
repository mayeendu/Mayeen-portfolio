import { MongoClient } from "mongodb";

// Reuse one client across hot reloads and serverless invocations.
const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  globalForMongo._mongoClient ??= new MongoClient(uri).connect();
  return globalForMongo._mongoClient;
}
