// CREATE: adds a new book to the database.
// The browser sends the book title and author to /api/add-item.

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
    const data = await req.json();

    await db.sql`INSERT INTO items (title, author) VALUES (${data.title}, ${data.author})`;

    return Response.json({ message: "Book added" });
}

export const config = { path: "/api/add-item" };