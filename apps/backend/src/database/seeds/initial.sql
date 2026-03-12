-- Transly Initial Seed Data
-- Provides starter data for development and testing

-- ============================================================
-- ADMIN USER
-- Password: Admin@123456 (bcrypt hash)
-- ============================================================

INSERT INTO users (
  id,
  first_name,
  last_name,
  email,
  password,
  role,
  status,
  plan,
  email_verified,
  company
) VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'Admin',
  'User',
  'admin@transly.io',
  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/yz/YXHK', -- Admin@123456
  'admin',
  'active',
  'enterprise',
  true,
  'Transly'
);

-- ============================================================
-- SAMPLE TRANSLATOR
-- Password: Translator@123
-- ============================================================

INSERT INTO users (
  id,
  first_name,
  last_name,
  email,
  password,
  role,
  status,
  plan,
  email_verified,
  preferred_language
) VALUES (
  'a0000000-0000-0000-0000-000000000002',
  'Marie',
  'Dubois',
  'translator@transly.io',
  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/yz/YXHK',
  'translator',
  'active',
  'pro',
  true,
  'fr'
);

-- ============================================================
-- SAMPLE CUSTOMER
-- Password: Customer@123
-- ============================================================

INSERT INTO users (
  id,
  first_name,
  last_name,
  email,
  password,
  role,
  status,
  plan,
  email_verified,
  company
) VALUES (
  'a0000000-0000-0000-0000-000000000003',
  'John',
  'Smith',
  'customer@transly.io',
  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/yz/YXHK',
  'user',
  'active',
  'pro',
  true,
  'Acme Corporation'
);

-- ============================================================
-- SUBSCRIPTIONS FOR SEED USERS
-- ============================================================

INSERT INTO subscriptions (
  user_id,
  plan,
  status,
  billing_interval,
  amount,
  currency,
  word_limit_monthly,
  words_used_this_month,
  current_period_start,
  current_period_end
) VALUES
(
  'a0000000-0000-0000-0000-000000000001',
  'enterprise',
  'active',
  'annual',
  0,
  'USD',
  -1,
  0,
  NOW(),
  NOW() + INTERVAL '1 year'
),
(
  'a0000000-0000-0000-0000-000000000002',
  'pro',
  'active',
  'monthly',
  49.00,
  'USD',
  50000,
  0,
  NOW(),
  NOW() + INTERVAL '1 month'
),
(
  'a0000000-0000-0000-0000-000000000003',
  'pro',
  'active',
  'monthly',
  49.00,
  'USD',
  50000,
  1250,
  NOW(),
  NOW() + INTERVAL '1 month'
);

-- ============================================================
-- SAMPLE PROJECTS
-- ============================================================

INSERT INTO projects (
  id,
  name,
  description,
  type,
  status,
  source_language,
  target_languages,
  total_words,
  translated_words,
  progress_percent,
  owner_id
) VALUES
(
  'b0000000-0000-0000-0000-000000000001',
  'Website Localization — EU Market',
  'Full website localization for French, German, Spanish and Italian markets',
  'website',
  'in_progress',
  'en',
  'fr,de,es,it',
  15000,
  8750,
  58.33,
  'a0000000-0000-0000-0000-000000000003'
),
(
  'b0000000-0000-0000-0000-000000000002',
  'Mobile App Strings v2.1.0',
  'Translation of all UI strings for the new mobile app release',
  'software',
  'active',
  'en',
  'ja,ko,zh',
  3200,
  0,
  0,
  'a0000000-0000-0000-0000-000000000003'
),
(
  'b0000000-0000-0000-0000-000000000003',
  'Legal Terms of Service',
  'Certified translation of Terms of Service and Privacy Policy',
  'legal',
  'completed',
  'en',
  'fr,de',
  8500,
  8500,
  100,
  'a0000000-0000-0000-0000-000000000003'
);

-- ============================================================
-- SAMPLE TRANSLATIONS
-- ============================================================

INSERT INTO translations (
  project_id,
  source_language,
  target_language,
  source_text,
  translated_text,
  status,
  quality,
  key,
  namespace,
  word_count,
  character_count,
  translator_id
) VALUES
(
  'b0000000-0000-0000-0000-000000000001',
  'en',
  'fr',
  'Welcome to our platform. We help you translate your content into over 100 languages.',
  'Bienvenue sur notre plateforme. Nous vous aidons à traduire votre contenu dans plus de 100 langues.',
  'completed',
  'professional',
  'hero.welcome',
  'homepage',
  17,
  86,
  'a0000000-0000-0000-0000-000000000002'
),
(
  'b0000000-0000-0000-0000-000000000001',
  'en',
  'de',
  'Welcome to our platform. We help you translate your content into over 100 languages.',
  'Willkommen auf unserer Plattform. Wir helfen Ihnen, Ihre Inhalte in über 100 Sprachen zu übersetzen.',
  'review',
  'professional',
  'hero.welcome',
  'homepage',
  17,
  86,
  'a0000000-0000-0000-0000-000000000002'
),
(
  'b0000000-0000-0000-0000-000000000001',
  'en',
  'es',
  'Get started for free. No credit card required.',
  NULL,
  'pending',
  'standard',
  'hero.cta',
  'homepage',
  8,
  46,
  NULL
);

-- ============================================================
-- SAMPLE ORDERS
-- ============================================================

INSERT INTO orders (
  id,
  order_number,
  status,
  payment_status,
  subtotal,
  discount,
  tax,
  total,
  currency,
  word_count,
  target_languages,
  user_id,
  project_id,
  paid_at,
  completed_at
) VALUES
(
  'c0000000-0000-0000-0000-000000000001',
  'TRN-20240101-ABC123',
  'completed',
  'paid',
  680.00,
  0.00,
  0.00,
  680.00,
  'USD',
  8500,
  'fr,de',
  'a0000000-0000-0000-0000-000000000003',
  'b0000000-0000-0000-0000-000000000003',
  NOW() - INTERVAL '30 days',
  NOW() - INTERVAL '15 days'
),
(
  'c0000000-0000-0000-0000-000000000002',
  'TRN-20240201-DEF456',
  'processing',
  'paid',
  4800.00,
  0.00,
  0.00,
  4800.00,
  'USD',
  15000,
  'fr,de,es,it',
  'a0000000-0000-0000-0000-000000000003',
  'b0000000-0000-0000-0000-000000000001',
  NOW() - INTERVAL '5 days',
  NULL
);
