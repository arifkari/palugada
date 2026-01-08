-- Create enum for user roles
CREATE TYPE public.user_role AS ENUM ('client', 'worker');

-- Create users/profiles table
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'client',
  location TEXT,
  profession TEXT,
  skills TEXT[] DEFAULT '{}',
  experience_years INTEGER DEFAULT 0,
  rating NUMERIC(2,1) DEFAULT 0,
  daily_rate INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  avatar_url TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Everyone can view worker profiles (public listing)
CREATE POLICY "Workers are viewable by everyone" 
ON public.profiles 
FOR SELECT 
USING (role = 'worker');

-- Authenticated users can view all profiles
CREATE POLICY "Authenticated users can view all profiles" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (true);

-- Users can insert their own profile
CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Users can update their own profile
CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
TO authenticated
USING (auth.uid() = user_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'name', 'User'),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data ->> 'role')::user_role, 'client')
  );
  RETURN NEW;
END;
$$;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert seed data for workers
INSERT INTO public.profiles (name, email, role, location, profession, skills, experience_years, rating, daily_rate, is_available, avatar_url, description) VALUES
(
  'Ahmad Suryanto',
  'ahmad.suryanto@palugada.id',
  'worker',
  'Jakarta Selatan',
  'Mandor Senior',
  ARRAY['konstruksi', 'manajemen tim', 'perencanaan proyek'],
  15,
  4.9,
  500000,
  true,
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  'Mandor berpengalaman dengan lebih dari 15 tahun di bidang konstruksi. Ahli dalam mengelola tim besar dan proyek-proyek pembangunan rumah, gedung, dan renovasi.'
),
(
  'Budi Prasetyo',
  'budi.prasetyo@palugada.id',
  'worker',
  'Depok',
  'Tukang Batu',
  ARRAY['pasang bata', 'plester', 'acian', 'pondasi'],
  8,
  4.8,
  250000,
  true,
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
  'Tukang batu profesional yang teliti dan rapi. Spesialisasi dalam pekerjaan dinding, plester, dan acian dengan hasil berkualitas tinggi.'
),
(
  'Dedi Mulyadi',
  'dedi.mulyadi@palugada.id',
  'worker',
  'Tangerang',
  'Tukang Listrik',
  ARRAY['instalasi listrik', 'panel listrik', 'troubleshoot', 'maintenance'],
  10,
  4.9,
  350000,
  false,
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
  'Teknisi listrik bersertifikat dengan pengalaman 10 tahun. Ahli dalam instalasi, perbaikan, dan perawatan sistem kelistrikan rumah dan gedung.'
);