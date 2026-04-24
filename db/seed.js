import db from "#db/client";
import bcrypt from "bcrypt";

import { createTask } from "#queries/tasks";
import { createUser } from "#queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  await db.query("TRUNCATE users, tasks RESTART IDENTITY CASCADE");
  const hashedPassword = await bcrypt.hash("password123", 10);

  const user1 = await createUser("Jeff", hashedPassword);
  await createUser("testuser", hashedPassword);

  await createTask("Buy groceries", false, user1.id);
  await createTask("Clean the kitchen", false, user1.id);
  await createTask("Finish homework", false, user1.id);
}
