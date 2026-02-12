
-- Add INSERT policy on profiles so users can create their own profile
CREATE POLICY "Users can create own profile"
ON public.profiles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Add policy so new users can assign themselves the default 'user' role
CREATE POLICY "Users can assign default role on signup"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id AND role = 'user'::public.app_role);
