-- create main user table
CREATE TABLE user_main (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_name VARCHAR(100) NOT NULL,
    user_phone VARCHAR(15) CHECK(user_phone ~ '^[0-9]{10}$') NOT NULL UNIQUE,
    user_role VARCHAR(20) NOT NULL CHECK (user_role IN ('superadmin', 'admin', 'supervisor', 'worker')),
    trade VARCHAR(50)  NULL,
    pin_hash VARCHAR(255) NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE sites(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    site_name VARCHAR(350) NOT NULL,
    site_location VARCHAR(500) NOT NULL,
    latitude NUMERIC(9,6) NULL,
    longitude NUMERIC(9,6) NULL,
    geofence_radius_m INTEGER NULL,
    access_code VARCHAR(4) CHECK(access_code ~ '^[0-9]{4}$') NOT NULL UNIQUE,
    shift_start TIME NOT NULL DEFAULT '08:00',
    shift_end TIME NOT NULL DEFAULT '17:00' ,
    supervisor_id INTEGER REFERENCES user_main(id) NULL ,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK(shift_end > shift_start)
);

    CREATE TABLE punches (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    worker_id INTEGER NOT NULL REFERENCES user_main(id),
    site_id INTEGER NOT NULL REFERENCES sites(id),
    punch_type VARCHAR(20) NOT NULL
        CHECK (punch_type IN ('check_in', 'check_out')),
    punched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    work_date DATE NOT NULL
        DEFAULT ((NOW() AT TIME ZONE 'Asia/Kolkata')::DATE),
    latitude NUMERIC(9,6),
    longitude NUMERIC(9,6),
    selfie_url VARCHAR(500),
            UNIQUE (worker_id, work_date, punch_type)
);