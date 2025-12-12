-- Enable REPLICA IDENTITY for realtime subscriptions
-- This is required for Supabase Realtime to track row-level changes

-- Enable REPLICA IDENTITY FULL on tables that need realtime updates
ALTER TABLE recycle_logs REPLICA IDENTITY FULL;
ALTER TABLE rewards_claimed REPLICA IDENTITY FULL;
ALTER TABLE store_reward_inventory REPLICA IDENTITY FULL;
ALTER TABLE points_history REPLICA IDENTITY FULL;
ALTER TABLE qr_scans REPLICA IDENTITY FULL;

-- Grant necessary permissions for realtime
GRANT SELECT ON recycle_logs TO anon, authenticated;
GRANT SELECT ON rewards_claimed TO anon, authenticated;
GRANT SELECT ON store_reward_inventory TO anon, authenticated;
GRANT SELECT ON points_history TO anon, authenticated;
GRANT SELECT ON qr_scans TO anon, authenticated;

-- Note: REPLICA IDENTITY FULL allows realtime to capture all column changes
-- but uses more storage. If only INSERT events are needed, you can use DEFAULT instead.
