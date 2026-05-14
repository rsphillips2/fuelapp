--
-- VolunteerNexus - Database Schema
-- Run this script against a PostgreSQL or AlloyDB database to create all tables.
-- This script is schema-agnostic — it creates tables in the current search_path.
--

CREATE TABLE IF NOT EXISTS users (
    id              BIGSERIAL       PRIMARY KEY,
    email           VARCHAR(255)    NOT NULL UNIQUE,
    first_name      VARCHAR(100)    NOT NULL,
    last_name       VARCHAR(100)    NOT NULL,
    role            VARCHAR(20)     NOT NULL,
    password        VARCHAR(255),
    created_at      TIMESTAMP       NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_role CHECK (role IN ('VOLUNTEER', 'ORGANIZATION'))
);

CREATE TABLE IF NOT EXISTS opportunities (
    id                  BIGSERIAL       PRIMARY KEY,
    title               VARCHAR(255)    NOT NULL,
    description         TEXT            NOT NULL,
    organization_name   VARCHAR(255),
    created_by          BIGINT          REFERENCES users(id),
    city                VARCHAR(100),
    state               VARCHAR(2),
    zip                 VARCHAR(10),
    event_date          DATE,
    volunteers_needed   INTEGER,
    contact_email       VARCHAR(255),
    time_commitment     VARCHAR(50),
    created_at          TIMESTAMP       NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS skills (
    id              BIGSERIAL       PRIMARY KEY,
    name            VARCHAR(100)    NOT NULL UNIQUE,
    description     VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS categories (
    id              BIGSERIAL       PRIMARY KEY,
    name            VARCHAR(100)    NOT NULL UNIQUE,
    description     VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS opportunity_skills (
    opportunity_id  BIGINT          NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    skill_id        BIGINT          NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    PRIMARY KEY (opportunity_id, skill_id)
);

CREATE TABLE IF NOT EXISTS opportunity_categories (
    opportunity_id  BIGINT          NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    category_id     BIGINT          NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    PRIMARY KEY (opportunity_id, category_id)
);

CREATE INDEX IF NOT EXISTS idx_opportunities_state ON opportunities(state);
CREATE INDEX IF NOT EXISTS idx_opportunities_event_date ON opportunities(event_date);
CREATE INDEX IF NOT EXISTS idx_opportunities_created_by ON opportunities(created_by);
