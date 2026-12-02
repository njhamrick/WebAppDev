// DELETE: removes one book from the database.
// The browser sends the book ID to /api/delete-item.

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const data = await req.json();

  await db.sql`DELETE FROM items WHERE id = ${data.id}`;

  return Response.json({ message: "Book deleted" });
}

export const config = { path: "/api/delete-item" };
