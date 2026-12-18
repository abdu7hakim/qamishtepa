GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON TABLE public.foods TO anon;

ALTER TABLE public.foods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read available foods"
ON public.foods
FOR SELECT
TO anon
USING (is_available = true);
