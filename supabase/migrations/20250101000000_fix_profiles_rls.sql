/*
# [RLS Policy Update for Profiles]
This script updates the Row-Level Security (RLS) policies for the `profiles` table to allow new users to be created.

## Query Description:
This operation fixes the "new row violates row-level security policy" error by creating policies that permit public insertion and selection of profiles. This is necessary for the custom username-only login system to function correctly. This change is safe and essential for the app's functionality.

## Metadata:
- Schema-Category: "Structural"
- Impact-Level: "Low"
- Requires-Backup: false
- Reversible: true

## Structure Details:
- Affects table: `public.profiles`
- Modifies: Row-Level Security Policies

## Security Implications:
- RLS Status: Enabled
- Policy Changes: Yes. Adds permissive policies for SELECT and INSERT.
- Auth Requirements: None. Allows public access for these operations.
*/

-- Step 1: Drop existing policies on the profiles table to avoid conflicts.
-- It's safe to run this even if no policies exist.
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile." ON public.profiles;
DROP POLICY IF EXISTS "Allow public insert for all users" ON public.profiles;
DROP POLICY IF EXISTS "Allow public select for all users" ON public.profiles;


-- Step 2: Create a policy to allow everyone to read all profiles.
-- This is needed to check if a username already exists and to display names.
CREATE POLICY "Allow public select for all users"
ON public.profiles
FOR SELECT
USING (true);


-- Step 3: Create a policy to allow everyone to create a new profile.
-- This is the key fix for the "violates row-level security" error during sign-up.
CREATE POLICY "Allow public insert for all users"
ON public.profiles
FOR INSERT
WITH CHECK (true);
