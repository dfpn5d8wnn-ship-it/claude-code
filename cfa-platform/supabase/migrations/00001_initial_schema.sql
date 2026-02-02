-- CFA Platform Database Schema
-- Initial migration

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- Enums
CREATE TYPE user_role AS ENUM ('shipper', 'carrier', 'admin');
CREATE TYPE load_status AS ENUM ('draft', 'posted', 'matched', 'assigned', 'in_transit', 'delivered', 'completed', 'cancelled');
CREATE TYPE bid_status AS ENUM ('pending', 'accepted', 'rejected', 'withdrawn', 'expired');
CREATE TYPE equipment_type AS ENUM ('flatbed', 'van', 'reefer', 'tanker', 'container', 'lowboy', 'step_deck', 'double_drop', 'rgn', 'curtainsider', 'b_double', 'road_train');
CREATE TYPE document_type AS ENUM ('bol', 'pod', 'invoice', 'rate_confirmation', 'insurance_certificate', 'other');
CREATE TYPE payment_status AS ENUM ('pending', 'processing', 'completed', 'failed', 'refunded');
CREATE TYPE notification_type AS ENUM ('load_posted', 'bid_received', 'bid_accepted', 'bid_rejected', 'load_assigned', 'load_picked_up', 'load_delivered', 'payment_received', 'message_received', 'system');

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role user_role NOT NULL DEFAULT 'shipper',
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT,
    company_name TEXT,
    abn TEXT, -- Australian Business Number
    avatar_url TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Carrier profiles (additional info for carriers)
CREATE TABLE carrier_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    mc_number TEXT,
    fleet_size INTEGER DEFAULT 1,
    equipment_types equipment_type[] DEFAULT '{}',
    service_areas TEXT[] DEFAULT '{}',
    insurance_expiry DATE,
    rating DECIMAL(2,1) CHECK (rating >= 0 AND rating <= 5),
    total_loads_completed INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Loads table
CREATE TABLE loads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shipper_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    carrier_id UUID REFERENCES users(id) ON DELETE SET NULL,

    -- Basic info
    title TEXT NOT NULL,
    description TEXT,
    reference TEXT,

    -- Pickup location
    pickup_address TEXT NOT NULL,
    pickup_city TEXT NOT NULL,
    pickup_state TEXT NOT NULL,
    pickup_postcode TEXT NOT NULL,
    pickup_country TEXT DEFAULT 'Australia',
    pickup_location GEOGRAPHY(POINT),
    pickup_date DATE NOT NULL,
    pickup_time_start TIME,
    pickup_time_end TIME,
    pickup_instructions TEXT,

    -- Delivery location
    delivery_address TEXT NOT NULL,
    delivery_city TEXT NOT NULL,
    delivery_state TEXT NOT NULL,
    delivery_postcode TEXT NOT NULL,
    delivery_country TEXT DEFAULT 'Australia',
    delivery_location GEOGRAPHY(POINT),
    delivery_date DATE NOT NULL,
    delivery_time_start TIME,
    delivery_time_end TIME,
    delivery_instructions TEXT,

    -- Cargo details
    cargo_type TEXT NOT NULL,
    weight DECIMAL(10,2) NOT NULL,
    weight_unit TEXT DEFAULT 'kg',
    dimensions_length DECIMAL(10,2),
    dimensions_width DECIMAL(10,2),
    dimensions_height DECIMAL(10,2),
    dimensions_unit TEXT DEFAULT 'cm',
    pallet_count INTEGER,
    equipment_required equipment_type NOT NULL,
    is_hazmat BOOLEAN DEFAULT FALSE,
    is_temperature_controlled BOOLEAN DEFAULT FALSE,
    temp_min DECIMAL(5,2),
    temp_max DECIMAL(5,2),
    temp_unit TEXT DEFAULT 'C',

    -- Pricing
    budget DECIMAL(10,2),
    accepted_price DECIMAL(10,2),
    platform_fee DECIMAL(10,2),
    currency TEXT DEFAULT 'AUD',

    -- Status
    status load_status DEFAULT 'draft',

    -- Tracking
    current_latitude DECIMAL(10,8),
    current_longitude DECIMAL(11,8),
    current_location_updated_at TIMESTAMPTZ,
    estimated_arrival TIMESTAMPTZ,

    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    posted_at TIMESTAMPTZ,
    assigned_at TIMESTAMPTZ,
    picked_up_at TIMESTAMPTZ,
    delivered_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ
);

-- Bids table
CREATE TABLE bids (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    load_id UUID NOT NULL REFERENCES loads(id) ON DELETE CASCADE,
    carrier_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'AUD',
    message TEXT,
    estimated_pickup_date DATE,
    estimated_delivery_date DATE,
    status bid_status DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ,

    UNIQUE(load_id, carrier_id)
);

-- Documents table
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    load_id UUID REFERENCES loads(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type document_type NOT NULL,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    mime_type TEXT,
    size INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    data JSONB,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payments table
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    load_id UUID NOT NULL REFERENCES loads(id) ON DELETE CASCADE,
    shipper_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    carrier_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    platform_fee DECIMAL(10,2) NOT NULL,
    carrier_payout DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'AUD',
    status payment_status DEFAULT 'pending',
    stripe_payment_intent_id TEXT,
    paid_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    load_id UUID NOT NULL REFERENCES loads(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reviewee_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE(load_id, reviewer_id)
);

-- Indexes for performance
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_loads_shipper ON loads(shipper_id);
CREATE INDEX idx_loads_carrier ON loads(carrier_id);
CREATE INDEX idx_loads_status ON loads(status);
CREATE INDEX idx_loads_pickup_date ON loads(pickup_date);
CREATE INDEX idx_loads_delivery_date ON loads(delivery_date);
CREATE INDEX idx_loads_pickup_state ON loads(pickup_state);
CREATE INDEX idx_loads_delivery_state ON loads(delivery_state);
CREATE INDEX idx_loads_equipment ON loads(equipment_required);
CREATE INDEX idx_bids_load ON bids(load_id);
CREATE INDEX idx_bids_carrier ON bids(carrier_id);
CREATE INDEX idx_bids_status ON bids(status);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = FALSE;

-- Spatial indexes for location-based queries
CREATE INDEX idx_loads_pickup_location ON loads USING GIST(pickup_location);
CREATE INDEX idx_loads_delivery_location ON loads USING GIST(delivery_location);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_carrier_profiles_updated_at BEFORE UPDATE ON carrier_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_loads_updated_at BEFORE UPDATE ON loads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bids_updated_at BEFORE UPDATE ON bids
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE carrier_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE loads ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Users: can read all, but only update own
CREATE POLICY "Users can view all profiles" ON users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);

-- Carrier profiles: public read, owner update
CREATE POLICY "Carrier profiles are viewable by everyone" ON carrier_profiles FOR SELECT USING (true);
CREATE POLICY "Carriers can update own profile" ON carrier_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Carriers can insert own profile" ON carrier_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Loads: shippers see own, carriers see posted loads
CREATE POLICY "Shippers can view own loads" ON loads FOR SELECT
    USING (auth.uid() = shipper_id OR auth.uid() = carrier_id OR status IN ('posted', 'matched'));
CREATE POLICY "Shippers can insert loads" ON loads FOR INSERT WITH CHECK (auth.uid() = shipper_id);
CREATE POLICY "Shippers can update own loads" ON loads FOR UPDATE USING (auth.uid() = shipper_id OR auth.uid() = carrier_id);

-- Bids: carriers see own, shippers see bids on their loads
CREATE POLICY "Users can view relevant bids" ON bids FOR SELECT
    USING (auth.uid() = carrier_id OR auth.uid() IN (SELECT shipper_id FROM loads WHERE id = load_id));
CREATE POLICY "Carriers can insert bids" ON bids FOR INSERT WITH CHECK (auth.uid() = carrier_id);
CREATE POLICY "Carriers can update own bids" ON bids FOR UPDATE USING (auth.uid() = carrier_id);

-- Notifications: users see own
CREATE POLICY "Users can view own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- Documents: involved parties can view
CREATE POLICY "Users can view relevant documents" ON documents FOR SELECT
    USING (auth.uid() = user_id OR auth.uid() IN (
        SELECT shipper_id FROM loads WHERE id = load_id
        UNION
        SELECT carrier_id FROM loads WHERE id = load_id
    ));
CREATE POLICY "Users can insert own documents" ON documents FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Payments: involved parties can view
CREATE POLICY "Users can view relevant payments" ON payments FOR SELECT
    USING (auth.uid() = shipper_id OR auth.uid() = carrier_id);

-- Reviews: public read, authenticated write
CREATE POLICY "Reviews are viewable by everyone" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users can insert reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- Function to create user profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, first_name, last_name, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
        COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'shipper')
    );

    -- If carrier, create carrier profile
    IF COALESCE(NEW.raw_user_meta_data->>'role', 'shipper') = 'carrier' THEN
        INSERT INTO public.carrier_profiles (user_id)
        VALUES (NEW.id);
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile on signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to calculate platform fee (5%)
CREATE OR REPLACE FUNCTION calculate_platform_fee(amount DECIMAL)
RETURNS DECIMAL AS $$
BEGIN
    RETURN ROUND(amount * 0.05, 2);
END;
$$ LANGUAGE plpgsql;

-- Function to update carrier rating
CREATE OR REPLACE FUNCTION update_carrier_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE carrier_profiles
    SET rating = (
        SELECT ROUND(AVG(rating)::numeric, 1)
        FROM reviews
        WHERE reviewee_id = NEW.reviewee_id
    )
    WHERE user_id = NEW.reviewee_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_rating_after_review
    AFTER INSERT ON reviews
    FOR EACH ROW EXECUTE FUNCTION update_carrier_rating();
