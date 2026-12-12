import { MongoClient } from "mongodb";

// Reuse one client across hot reloads and serverless invocations.
const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClient) {
    const client = new MongoClient(uri, {
      appName: "mayeen-portfolio",
      // Fail fast so the contact form shows an error instead of hanging.
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 5,
    });
    globalForMongo._mongoClient = client.connect().catch((err) => {
      // Don't cache a failed connection: the next request should retry.
      globalForMongo._mongoClient = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClient;
}

export function getMessagesCollection(client: MongoClient) {
  return client.db(process.env.MONGODB_DB || "portfolio").collection<ContactMessage>("messages");
}

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
  createdAt: Date;
  read: boolean;
};
