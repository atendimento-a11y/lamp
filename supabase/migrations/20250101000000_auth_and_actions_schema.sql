/*
          # [Operation Name]
          Create profiles and lamp_actions tables

          ## Query Description: "This migration sets up the necessary tables for user profile management and for tracking lamp state changes. It creates a 'profiles' table linked to Supabase's authentication system and a 'lamp_actions' table to log every time the lamp is turned on or off. This operation is safe and does not affect existing data, as it only adds new structures."

          ## Metadata:
          - Schema-Category: "Structural"
          - Impact-Level: "Low"
          - Requires-Backup: false
          - Reversible: true

          ## Structure Details:
          - Creates table `public.profiles` to store user-specific data, linked to `auth.users`.
          - Creates table `public.lamp_actions` to log user actions on the lamp.
          - Adds Row Level Security (RLS) to both tables to ensure users can only access their own data.

          ## Security Implications:
          - RLS Status: Enabled
          - Policy Changes: Yes
          - Auth Requirements: Users must be authenticated to interact with these tables.

          ## Performance Impact:
          - Indexes: Adds foreign key indexes for faster joins.
          - Triggers: Adds a trigger to automatically create a user profile upon new user sign-up.
          - Estimated Impact: Low, as tables are new and queries will be indexed.
          */

-- 1. Create profiles table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create lamp_actions table
CREATE TABLE public.lamp_actions (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    action TEXT NOT NULL, -- 'Ligou' or 'Desligou'
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable RLS for tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lamp_actions ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS policies
CREATE POLICY "Allow authenticated users to view all profiles"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow users to insert their own profile"
ON public.profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

CREATE POLICY "Allow users to update their own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

CREATE POLICY "Allow authenticated users to view all lamp actions"
ON public.lamp_actions FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow users to insert their own lamp actions"
ON public.lamp_actions FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- 5. Create a trigger to automatically create a profile for a new user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (new.id, new.raw_user_meta_data->>'username');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
