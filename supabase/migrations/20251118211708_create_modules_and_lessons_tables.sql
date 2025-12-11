/*
  # Create modules and lessons tables

  1. New Tables
    - `modules`
      - `id` (uuid, primary key)
      - `title` (text, module title)
      - `description` (text, module description)
      - `image_url` (text, module cover image)
      - `order` (integer, display order)
      - `section` (integer, 1 or 2 for section grouping)
      - `created_at` (timestamptz)
    
    - `lessons`
      - `id` (uuid, primary key)
      - `module_id` (uuid, foreign key to modules)
      - `title` (text, lesson title)
      - `description` (text, lesson description)
      - `youtube_url` (text, YouTube video URL)
      - `order` (integer, lesson order within module)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to read data
*/

CREATE TABLE IF NOT EXISTS modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_url text,
  "order" integer NOT NULL,
  section integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id uuid NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  youtube_url text,
  "order" integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read modules"
  ON modules
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Users can read lessons"
  ON lessons
  FOR SELECT
  TO authenticated, anon
  USING (true);