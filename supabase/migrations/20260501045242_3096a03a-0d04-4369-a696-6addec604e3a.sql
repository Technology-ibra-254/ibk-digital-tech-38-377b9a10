
-- Restrict profiles SELECT to authenticated users only
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own profile for updates" ON public.profiles;

CREATE POLICY "Authenticated users can view profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (true);

-- Restrict job_matches INSERT to the creator of the related job
DROP POLICY IF EXISTS "System can create job matches" ON public.job_matches;

CREATE POLICY "Job creators can create job matches"
ON public.job_matches
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.job_posts jp
    WHERE jp.id = job_matches.job_id
      AND jp.creator_id = auth.uid()
  )
);
