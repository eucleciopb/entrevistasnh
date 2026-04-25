-- Create Candidates table
CREATE TABLE IF NOT EXISTS public.candidates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    birth_date DATE,
    age INTEGER,
    vacancy TEXT NOT NULL CHECK (vacancy IN ('caixa', 'balconista')),
    salary_presented TEXT,
    salary_accepted BOOLEAN,
    availability_horary TEXT,
    conditions_accepted BOOLEAN,
    acceptance_timestamp TIMESTAMP WITH TIME ZONE,
    total_score INTEGER NOT NULL,
    profile TEXT,
    responses JSONB,
    photo_url TEXT,
    motivation TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'interview', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    -- UNIQUE CONSTRAINT: Prevent duplicate applications for the same phone and vacancy
    CONSTRAINT unique_phone_vacancy UNIQUE (phone, vacancy)
);

-- Enable Row Level Security
ALTER TABLE public.candidates ENABLE ROW LEVEL SECURITY;

-- Policy: Allow everyone to insert (for registration)
DROP POLICY IF EXISTS "Enable insert for all users" ON public.candidates;
CREATE POLICY "Enable insert for all users" ON public.candidates
    FOR INSERT 
    TO anon, authenticated
    WITH CHECK (true);

-- Policy: Allow authenticated OR anon users to view all (Admin)
-- Note: In a production app, this should be restricted to 'authenticated'
DROP POLICY IF EXISTS "Enable select for authenticated users only" ON public.candidates;
CREATE POLICY "Enable select for all users" ON public.candidates
    FOR SELECT 
    TO anon, authenticated
    USING (true);

-- Policy: Allow authenticated OR anon users to update (Admin)
DROP POLICY IF EXISTS "Enable update for authenticated users only" ON public.candidates;
CREATE POLICY "Enable update for all users" ON public.candidates
    FOR UPDATE 
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

-- Policy: Allow authenticated OR anon users to delete (Admin)
    TO anon, authenticated
    USING (true);

-- Vacancies Table
CREATE TABLE IF NOT EXISTS public.vacancies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    salary TEXT,
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'closed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed initial vacancies
INSERT INTO public.vacancies (title, slug, salary, status) 
VALUES 
    ('Caixa / Perfumista', 'caixa', 'R$ 1.850,00 + Gratificações', 'open'),
    ('Balconista', 'balconista', 'R$ 2.100,00 + Comissões', 'open')
ON CONFLICT (slug) DO UPDATE SET salary = EXCLUDED.salary;

-- Policies for vacancies
ALTER TABLE public.vacancies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for vacancies" ON public.vacancies FOR SELECT USING (true);
CREATE POLICY "Admin write access for vacancies" ON public.vacancies FOR ALL USING (true);
