// Checks the MongoDB connection and lists the latest contact messages.
// Run with: npm run db:check   (reads MONGODB_URI from .env.local)
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("✗ MONGODB_URI is not set. Add it to .env.local (see .env.example).");
  process.exit(1);
}

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
try {
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || "portfolio");
  await db.command({ ping: 1 });
  console.log(`✓ Connected to MongoDB (database "${db.databaseName}")`);

  const messages = db.collection("messages");
  const total = await messages.countDocuments();
  console.log(`✓ ${total} message(s) in "messages"`);

  const latest = await messages.find().sort({ createdAt: -1 }).limit(5).toArray();
  for (const m of latest) {
    console.log(`  • ${m.createdAt?.toISOString?.() ?? "?"}  ${m.name} <${m.email}>  ${m.read ? "" : "(unread)"}`);
  }
} catch (err) {
  console.error("✗ Could not connect:", err.message);
  if (/auth/i.test(err.message)) console.error("  Check the database username and password in the URI.");
  if (/timed out|ENOTFOUND|querySrv/i.test(err.message))
    console.error("  Check Atlas → Network Access allows your IP (or 0.0.0.0/0) and the cluster address is right.");
  process.exitCode = 1;
} finally {
  await client.close();
}
