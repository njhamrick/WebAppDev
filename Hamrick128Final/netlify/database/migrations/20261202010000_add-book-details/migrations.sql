-- Adds additional book details to the library.

ALTER TABLE items
ADD COLUMN series TEXT,
ADD COLUMN book_number INTEGER,
ADD COLUMN rating INTEGER;