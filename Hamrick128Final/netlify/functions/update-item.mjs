// UPDATE: changes the title and author of a book.
// The browser sends the book ID, title, and author to /api/update-item.

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
    const data = await req.json();

    await db.sql`UPDATE items SET title = ${data.title}, author = ${data.author} WHERE id = ${data.id}`;

    return Response.json({ message: "Book updated" });
}

export const config = { path: "/api/update-item" };