import db from "#db/client";

/** Creates a new user */
export async function createUser(username, password) {
  const {
    rows: [user],
  } = await db.query(
    "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username",
    [username, password],
  );
  return user;
}

/** Finds a user by ID */
export async function getUserById(id) {
  const {
    rows: [user],
  } = await db.query("SELECT id, username FROM users WHERE id = $1", [id]);
  return user;
}

/** Finds a user by username for login */
export async function getUserByUsername(username) {
  const {
    rows: [user],
  } = await db.query("SELECT * FROM users WHERE username = $1", [username]);
  return user;
}
