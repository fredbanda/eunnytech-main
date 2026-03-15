-- Add services column to project_inquiries if it doesn't exist
ALTER TABLE project_inquiries ADD COLUMN IF NOT EXISTS services TEXT;

-- Rename budget_range to budget if needed (ignore error if already correct)
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'project_inquiries' AND column_name = 'budget_range') THEN
    ALTER TABLE project_inquiries RENAME COLUMN budget_range TO budget;
  END IF;
END $$;
