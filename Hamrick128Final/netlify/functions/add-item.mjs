// CREATE: adds a new book to the database.
// The browser sends the book title and author to /api/add-item.

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const data = await req.json();
  // Validate required book details.
  if (!data.title || !data.author) {
    return new Response("Title and author are required", {
      status: 400
    });
  }

  // Validate the optional book number.
  if (data.book_number !== null &&
    (!Number.isInteger(data.book_number) || data.book_number < 1)) {
    return new Response("Invalid book number", {
      status: 400
    });
  }

  // Validate the optional rating.
  if (data.rating !== null &&
    (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5)) {
    return new Response("Invalid rating", {
      status: 400
    });
  }
  await db.sql`
    INSERT INTO items (title, author, series, book_number, rating)
    VALUES (${data.title}, ${data.author}, ${data.series}, ${data.book_number}, ${data.rating})
`;

  return Response.json({ message: "Book added" });
}

export const config = { path: "/api/add-item" };