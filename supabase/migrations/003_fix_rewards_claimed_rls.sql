-- Fix RLS policy for rewards_claimed table to allow authenticated users to insert their own claims

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Users can claim their own rewards" ON rewards_claimed;
DROP POLICY IF EXISTS "Users can insert their own claims" ON rewards_claimed;

-- Enable RLS
ALTER TABLE rewards_claimed ENABLE ROW LEVEL SECURITY;

-- Allow users to view their own claimed rewards
DROP POLICY IF EXISTS "Users can view their own claimed rewards" ON rewards_claimed;
CREATE POLICY "Users can view their own claimed rewards" ON rewards_claimed
  FOR SELECT
  USING (auth.uid() = user_id);

-- Allow authenticated users to insert their own reward claims
CREATE POLICY "Users can insert their own claims" ON rewards_claimed
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Allow service role to manage all claims (for admin purposes)
DROP POLICY IF EXISTS "Service role can manage all claims" ON rewards_claimed;
CREATE POLICY "Service role can manage all claims" ON rewards_claimed
  FOR ALL
  USING (auth.role() = 'service_role');
