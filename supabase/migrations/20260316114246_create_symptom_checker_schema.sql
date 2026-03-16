/*
  # Create CuroAI Symptom Checker Schema

  1. New Tables
    - `diseases`
      - `id` (uuid, primary key)
      - `name` (text, disease name)
      - `symptoms` (text[], array of symptom names)
      - `advice` (text, general health advice)
      - `created_at` (timestamp)
    
    - `emergency_conditions`
      - `id` (uuid, primary key)
      - `symptom_combination` (text[], array of critical symptoms)
      - `warning_message` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (this is informational health data)

  3. Sample Data
    - Populate with initial disease and symptom data
    - Add emergency condition combinations
*/

-- Create diseases table
CREATE TABLE IF NOT EXISTS diseases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  symptoms text[] NOT NULL,
  advice text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create emergency conditions table
CREATE TABLE IF NOT EXISTS emergency_conditions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symptom_combination text[] NOT NULL,
  warning_message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE diseases ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_conditions ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Anyone can read diseases"
  ON diseases
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can read emergency conditions"
  ON emergency_conditions
  FOR SELECT
  TO anon
  USING (true);

-- Insert sample diseases
INSERT INTO diseases (name, symptoms, advice) VALUES
  ('Flu', ARRAY['fever', 'cough', 'fatigue', 'sore throat'], 'Rest and stay hydrated. Monitor your temperature. Consider over-the-counter medications for symptom relief.'),
  ('Common Cold', ARRAY['cough', 'sneezing', 'sore throat'], 'Get plenty of rest. Drink warm fluids. Use saline nasal drops if needed.'),
  ('Migraine', ARRAY['headache', 'nausea', 'dizziness'], 'Rest in a quiet, dark room. Stay hydrated. Avoid triggers like bright lights and loud sounds.'),
  ('Food Poisoning', ARRAY['nausea', 'fatigue', 'stomach pain'], 'Stay hydrated with small sips of water. Avoid solid foods initially. Seek medical care if symptoms persist beyond 48 hours.'),
  ('COVID-like illness', ARRAY['fever', 'cough', 'fatigue', 'shortness of breath'], 'Self-isolate and get tested. Monitor oxygen levels if possible. Seek medical care if breathing worsens.'),
  ('Tension Headache', ARRAY['headache', 'fatigue'], 'Take breaks from screens. Practice relaxation techniques. Apply a warm compress to neck and shoulders.'),
  ('Gastroenteritis', ARRAY['nausea', 'stomach pain', 'dizziness', 'fatigue'], 'Stay hydrated with electrolyte solutions. Eat bland foods when ready. Rest as much as possible.'),
  ('Allergic Reaction', ARRAY['sneezing', 'cough'], 'Avoid known allergens. Consider antihistamines. Keep windows closed during high pollen days.'),
  ('Dehydration', ARRAY['dizziness', 'fatigue', 'headache'], 'Drink water regularly. Avoid excessive caffeine and alcohol. Eat water-rich foods.'),
  ('Bronchitis', ARRAY['cough', 'fatigue', 'chest pain', 'shortness of breath'], 'Rest and stay hydrated. Use a humidifier. Avoid smoke and irritants.')
ON CONFLICT (name) DO NOTHING;

-- Insert emergency conditions
INSERT INTO emergency_conditions (symptom_combination, warning_message) VALUES
  (ARRAY['chest pain', 'shortness of breath'], 'These symptoms may indicate a serious cardiac or respiratory emergency. Seek emergency medical care immediately.'),
  (ARRAY['severe headache', 'chest pain'], 'These symptoms require immediate medical evaluation. Call emergency services or go to the nearest emergency room.'),
  (ARRAY['chest pain'], 'Chest pain can be a sign of a serious condition. Seek emergency medical care immediately.');
