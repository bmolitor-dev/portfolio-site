CREATE TABLE projects (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(128) NOT NULL UNIQUE,
  title VARCHAR(256) NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(256) NOT NULL,
  email VARCHAR(320) NOT NULL,
  message_body TEXT NULL,
  phone_number VARCHAR(32) NULL,
  social_links TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);