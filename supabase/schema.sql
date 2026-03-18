-- Create bookings table
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    astrologer_id TEXT NOT NULL,
    service_id TEXT NOT NULL,
    booking_date DATE NOT NULL,
    time_slot TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    birth_details TEXT,
    status TEXT DEFAULT 'Pending' CHECK (status IN ('Pending', 'Completed', 'Cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Allow authentic users (admins) to select all bookings
CREATE POLICY "Admins can view all bookings" ON bookings
    FOR SELECT TO authenticated USING (true);

-- Allow admins to update bookings
CREATE POLICY "Admins can update bookings" ON bookings
    FOR UPDATE TO authenticated USING (true);

-- Allow anonymous users to insert bookings
CREATE POLICY "Anyone can insert a booking" ON bookings
    FOR INSERT TO anon WITH CHECK (true);
