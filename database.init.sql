DO $$
BEGIN
    -- Check if the schema 'leadspotr' already exists
    IF NOT EXISTS (
        SELECT schema_name
        FROM information_schema.schemata
        WHERE schema_name = 'leadspotr'
    ) THEN
        -- Create the schema 'leadspotr' if it does not exist
        EXECUTE 'CREATE SCHEMA leadspotr AUTHORIZATION postgres;';
        -- Additional initialization can go here, for example:
        -- EXECUTE 'CREATE TABLE leadspotr.example_table (id SERIAL PRIMARY KEY, name TEXT NOT NULL);';
    END IF;
END
$$;