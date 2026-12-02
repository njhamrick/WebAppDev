-- Adds an author column to the existing items table.

ALTER TABLE items
ADD COLUMN author TEXT;