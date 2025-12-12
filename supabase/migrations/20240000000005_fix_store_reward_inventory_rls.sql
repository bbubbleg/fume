-- Fix RLS policies for store_reward_inventory so clients can view rewards

-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public read access to store_reward_inventory" ON store_reward_inventory;
DROP POLICY IF EXISTS "Allow authenticated read access to store_reward_inventory" ON store_reward_inventory;

-- Enable RLS (if not already enabled)
ALTER TABLE store_reward_inventory ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon + authenticated) to view store reward inventory
CREATE POLICY "Allow public read access to store_reward_inventory"
ON store_reward_inventory
FOR SELECT
TO anon, authenticated
USING (true);

-- Also ensure rewards table is readable by clients
DROP POLICY IF EXISTS "Allow public read access to rewards" ON rewards;

ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to rewards"
ON rewards
FOR SELECT
TO anon, authenticated
USING (status = 'active');

-- Ensure stores table is readable
DROP POLICY IF EXISTS "Allow public read access to stores" ON stores;

ALTER TABLE stores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to stores"
ON stores
FOR SELECT
TO anon, authenticated
USING (status = 'active');
