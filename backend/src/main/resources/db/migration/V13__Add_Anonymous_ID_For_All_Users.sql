-- Add anonymous_id column to users table
-- This ensures ALL users (citizens, officers, admins) have anonymous IDs
-- to protect their identities from each other

ALTER TABLE users ADD COLUMN IF NOT EXISTS anonymous_id VARCHAR(50);

-- Create index for faster lookups (before adding unique constraint)
CREATE INDEX IF NOT EXISTS idx_users_anonymous_id ON users(anonymous_id);

-- Function to generate anonymous ID using MD5 hash of user ID
CREATE OR REPLACE FUNCTION generate_anonymous_id(user_id BIGINT, user_role VARCHAR(20))
RETURNS VARCHAR(50) AS $$
DECLARE
    hash_value TEXT;
    prefix TEXT;
BEGIN
    -- Determine prefix based on role
    CASE user_role
        WHEN 'CITIZEN' THEN prefix := 'CITIZEN';
        WHEN 'OFFICER' THEN prefix := 'OFFICER';
        WHEN 'ADMIN' THEN prefix := 'ADMIN';
        ELSE prefix := 'USER';
    END CASE;
    
    -- Generate hash from user ID and add salt for uniqueness
    hash_value := UPPER(SUBSTRING(MD5(user_id::TEXT || 'anonymous_salt_2026'), 1, 8));
    
    RETURN prefix || '-' || hash_value;
END;
$$ LANGUAGE plpgsql;

-- Update existing users with anonymous IDs
UPDATE users 
SET anonymous_id = generate_anonymous_id(id, role::VARCHAR)
WHERE anonymous_id IS NULL;

-- Add unique constraint after populating data
ALTER TABLE users ADD CONSTRAINT users_anonymous_id_unique UNIQUE (anonymous_id);

-- Make anonymous_id NOT NULL after populating existing records
ALTER TABLE users ALTER COLUMN anonymous_id SET NOT NULL;

-- Add comment
COMMENT ON COLUMN users.anonymous_id IS 'Unique anonymous identifier for user to protect their real identity (format: ROLE-XXXXXXXX)';

-- Drop the function as it's no longer needed after migration
DROP FUNCTION IF EXISTS generate_anonymous_id(BIGINT, VARCHAR);
