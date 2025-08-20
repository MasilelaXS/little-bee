-- Little Bee & MEMIS Database Schema
-- Designed for cPanel 130.0.3, PHP Backend, React Frontend
-- Fully supports current app features with admin management

-- ============================================================================
-- CORE TABLES
-- ============================================================================

-- Institutions table for multi-tenant support
CREATE TABLE institutions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL, -- 'daycare', 'memis'
    name VARCHAR(255) NOT NULL,
    display_name VARCHAR(255) NOT NULL,
    description TEXT,
    hero_title VARCHAR(255),
    hero_subtitle TEXT,
    about_description TEXT,
    contact_phone VARCHAR(50),
    contact_email VARCHAR(255),
    contact_address TEXT,
    logo_url VARCHAR(500),
    application_form_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Admin users table
CREATE TABLE admin_users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'admin', 'editor') DEFAULT 'admin',
    institution_id INT,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL
);

-- Sessions table for PHP session management
CREATE TABLE admin_sessions (
    id VARCHAR(128) PRIMARY KEY,
    user_id INT NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    data TEXT,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE
);

-- ============================================================================
-- CONTENT MANAGEMENT TABLES
-- ============================================================================

-- Content categories for flexible content management
CREATE TABLE content_categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(50), -- lucide icon name
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Content types for different data structures
CREATE TABLE content_types (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    category_id INT NOT NULL,
    component_name VARCHAR(100), -- React component mapping
    schema_definition JSON, -- JSON schema for validation
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES content_categories(id)
);

-- Main content table
CREATE TABLE content_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT NOT NULL,
    content_type_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    data JSON NOT NULL, -- Flexible JSON data storage
    metadata JSON, -- Additional metadata
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    version INT DEFAULT 1,
    sort_order INT DEFAULT 0,
    publish_date TIMESTAMP NULL,
    expire_date TIMESTAMP NULL,
    created_by INT,
    updated_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_institution_content (institution_id, content_type_id, slug),
    FOREIGN KEY (institution_id) REFERENCES institutions(id),
    FOREIGN KEY (content_type_id) REFERENCES content_types(id),
    FOREIGN KEY (created_by) REFERENCES admin_users(id) ON DELETE SET NULL,
    FOREIGN KEY (updated_by) REFERENCES admin_users(id) ON DELETE SET NULL
);

-- Content history for version control
CREATE TABLE content_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    content_item_id INT NOT NULL,
    version INT NOT NULL,
    data JSON NOT NULL,
    metadata JSON,
    changed_by INT,
    change_description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (content_item_id) REFERENCES content_items(id) ON DELETE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES admin_users(id) ON DELETE SET NULL
);

-- ============================================================================
-- MEDIA MANAGEMENT TABLES
-- ============================================================================

-- Media categories
CREATE TABLE media_categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    allowed_types VARCHAR(255) DEFAULT 'image/jpeg,image/png,image/gif,image/webp',
    max_file_size INT DEFAULT 5242880, -- 5MB in bytes
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Media files table
CREATE TABLE media_files (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT,
    category_id INT,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    thumbnail_path VARCHAR(500),
    file_size INT, -- in bytes
    mime_type VARCHAR(100),
    width INT, -- for images
    height INT, -- for images
    alt_text VARCHAR(255),
    title VARCHAR(255),
    description TEXT,
    metadata JSON, -- EXIF data, etc.
    sort_order INT DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    uploaded_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL,
    FOREIGN KEY (category_id) REFERENCES media_categories(id) ON DELETE SET NULL,
    FOREIGN KEY (uploaded_by) REFERENCES admin_users(id) ON DELETE SET NULL
);

-- Gallery images with activity categories
CREATE TABLE gallery_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT NOT NULL,
    media_file_id INT NOT NULL,
    activity_category VARCHAR(100),
    caption TEXT,
    sort_order INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE CASCADE,
    FOREIGN KEY (media_file_id) REFERENCES media_files(id) ON DELETE CASCADE
);

-- ============================================================================
-- SYSTEM SETTINGS
-- ============================================================================

-- System settings table for configuration
CREATE TABLE system_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    category VARCHAR(50) DEFAULT 'general',
    description TEXT,
    is_public BOOLEAN DEFAULT FALSE, -- Can be accessed by frontend
    updated_by INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES admin_users(id) ON DELETE SET NULL
);

-- ============================================================================
-- INITIAL DATA SETUP
-- ============================================================================

-- Insert institutions with complete information
INSERT INTO institutions (code, name, display_name, description, hero_title, hero_subtitle, about_description, contact_phone, contact_email, contact_address, application_form_url) VALUES
('daycare', 'little_bee', 'Little Bee Daycare', 'Early Childhood Development Centre', 
 'Welcome to Little Bee Daycare', 
 'Where Every Child Blooms with Love, Learning, and Laughter in a Safe, Nurturing Environment',
 'At Little Bee Daycare, we provide a warm, safe, and stimulating environment where children aged 18 months to 6 years can grow, learn, and develop essential skills through play-based learning and individual attention.',
 '012 345 6789', 'info@littlebeedaycare.co.za', 
 '123 Bee Street, Pretoria, 0001',
 '/assets/pdfs/application-forms-little-bee-2026.pdf'),

('memis', 'memis_primary', 'MEMIS Primary School', 'Motau English Independent School',
 'Welcome to MEMIS Primary School',
 'Excellence in Education, Character in Action - Preparing Leaders for Tomorrow',
 'MEMIS Primary School offers quality primary education from Grade 1-5, focusing on academic excellence, character development, and preparing students for success in their educational journey.',
 '012 987 6543', 'info@memisprimary.co.za',
 '456 Education Avenue, Pretoria, 0002',
 '/assets/pdfs/application-forms-memis-2026.pdf');

-- Insert content categories
INSERT INTO content_categories (name, slug, description, icon, sort_order) VALUES
('Financial', 'financial', 'Fee structures and financial information', 'CreditCard', 1),
('Educational', 'educational', 'Stationery lists and academic materials', 'BookOpen', 2),
('Academic', 'academic', 'Curriculum and subject information', 'GraduationCap', 3),
('Media', 'media', 'Image galleries and media content', 'Image', 4),
('Documents', 'documents', 'Forms and documentation', 'FileText', 5),
('Settings', 'settings', 'Institution settings and configuration', 'Settings', 6);

-- Insert content types with component mappings
INSERT INTO content_types (name, slug, category_id, component_name, schema_definition) VALUES
-- Fee Structure
('Fee Structure', 'fee-structure', 1, 'FeeStructure', JSON_OBJECT(
    'type', 'object',
    'properties', JSON_OBJECT(
        'enrollment', JSON_OBJECT('type', 'object'),
        'monthlyFees', JSON_OBJECT('type', 'object'),
        'bankingDetails', JSON_OBJECT('type', 'object'),
        'uniform', JSON_OBJECT('type', 'object'),
        'uniformBanking', JSON_OBJECT('type', 'object'),
        'toiletries', JSON_OBJECT('type', 'array'),
        'importantNotes', JSON_OBJECT('type', 'array')
    )
)),

-- Stationery List
('Stationery List', 'stationery-list', 2, 'StationeryList', JSON_OBJECT(
    'type', 'object',
    'properties', JSON_OBJECT(
        'stationeryByGrade', JSON_OBJECT('type', 'object'),
        'stationeryByAge', JSON_OBJECT('type', 'object'),
        'generalNotes', JSON_OBJECT('type', 'array')
    )
)),

-- Curriculum/Subjects
('Curriculum', 'curriculum', 3, 'Curriculum', JSON_OBJECT(
    'type', 'object',
    'properties', JSON_OBJECT(
        'subjectsByGrade', JSON_OBJECT('type', 'object'),
        'daycarePrograms', JSON_OBJECT('type', 'object'),
        'description', JSON_OBJECT('type', 'string')
    )
)),

-- Gallery
('Image Gallery', 'image-gallery', 4, 'Gallery', JSON_OBJECT(
    'type', 'object',
    'properties', JSON_OBJECT(
        'categories', JSON_OBJECT('type', 'array'),
        'images', JSON_OBJECT('type', 'array')
    )
)),

-- Hero Features
('Hero Features', 'hero-features', 6, 'HeroFeatures', JSON_OBJECT(
    'type', 'object',
    'properties', JSON_OBJECT(
        'features', JSON_OBJECT('type', 'array'),
        'highlightWords', JSON_OBJECT('type', 'array')
    )
)),

-- About Features
('About Features', 'about-features', 6, 'AboutFeatures', JSON_OBJECT(
    'type', 'object',
    'properties', JSON_OBJECT(
        'features', JSON_OBJECT('type', 'array')
    )
));

-- Insert media categories
INSERT INTO media_categories (name, slug, description, allowed_types) VALUES
('Gallery', 'gallery', 'Main gallery images', 'image/jpeg,image/png,image/gif,image/webp'),
('Activities', 'activities', 'Activity and event photos', 'image/jpeg,image/png,image/gif,image/webp'),
('Facilities', 'facilities', 'School and daycare facility images', 'image/jpeg,image/png,image/gif,image/webp'),
('Staff', 'staff', 'Staff and team photos', 'image/jpeg,image/png,image/gif,image/webp'),
('Documents', 'documents', 'Document images and PDFs', 'image/jpeg,image/png,application/pdf'),
('Logos', 'logos', 'Institution logos and branding', 'image/png,image/svg+xml'),
('Thumbnails', 'thumbnails', 'Thumbnail images for gallery', 'image/jpeg,image/png,image/webp');

-- Insert system settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, category, description, is_public) VALUES
('site_name', 'Little Bee & MEMIS', 'string', 'general', 'Main site name', TRUE),
('contact_hours', '{"monday_friday": "06:00 - 18:00", "saturday": "07:00 - 13:00", "sunday": "Closed"}', 'json', 'contact', 'Operating hours', TRUE),
('gallery_images_per_page', '12', 'number', 'gallery', 'Number of images per page in gallery', FALSE),
('max_upload_size', '5242880', 'number', 'media', 'Maximum file upload size in bytes', FALSE),
('maintenance_mode', 'false', 'boolean', 'system', 'Enable maintenance mode', FALSE);

-- ============================================================================
-- SAMPLE DATA - EXACT MATCH WITH CURRENT APP
-- ============================================================================

-- MEMIS Fee Structure (exact match with current component)
INSERT INTO content_items (institution_id, content_type_id, title, slug, data, status, created_by) VALUES
(2, 1, '2026 MEMIS Fee Structure', 'memis-fees-2026', JSON_OBJECT(
    'enrollment', JSON_OBJECT(
        'newLearners', 1900,
        'reRegistration', 1750
    ),
    'monthlyFees', JSON_OBJECT(
        'grades', 'Grade 1 – 5',
        'monthly', 1750,
        'annual', 19250,
        'discounted', 18287.50
    ),
    'bankingDetails', JSON_OBJECT(
        'accountName', 'Motau English Independent School',
        'bank', 'NEDBANK',
        'accountNumber', '129 572 2720',
        'branchCode', '198 765',
        'accountType', 'Current Account'
    ),
    'uniform', JSON_OBJECT(
        'shorts', 180,
        'golfShirt', 220,
        'jersey', 330,
        'tracksuits', 550,
        'sunHat', 160,
        'socks', 90,
        'schoolBag', 260,
        'beanie', 200,
        'longSleeveShirt', 125,
        'shortSleeveShirt', 110,
        'skirt', 170,
        'blazerPlusTie', 660
    ),
    'uniformBanking', JSON_OBJECT(
        'bank', 'Capitec',
        'accountNumber', '1265210797',
        'accountHolder', 'RV Motau'
    ),
    'importantNotes', JSON_ARRAY(
        'If you have more than one child (biological/legal) in the school, a R50 discount will be given monthly on the eldest child''s school fee account only.',
        'COMPULSORY FEES must be paid BEFORE the learner starts school: Registration/Enrolment and 1st month School Fees.',
        'Proof of payment must be emailed to mogorwane@littlebeedaycare.co.za.',
        'Reference when paying fees must be Surname, Initials and Grade (e.g. MOTAU RV G1).',
        'If your account is in arrears by one (1) month, your child will not be allowed to return to school UNTIL ALL FEES ARE PAID UP TO DATE.',
        'You must give the office one (1) month written notice if you withdraw your child from the school.',
        'Please note that the school will not accept November notice for December.'
    )
), 'published', NULL);

-- Little Bee Fee Structure (exact match with current component)
INSERT INTO content_items (institution_id, content_type_id, title, slug, data, status, created_by) VALUES
(1, 1, '2026 Little Bee Fee Structure', 'little-bee-fees-2026', JSON_OBJECT(
    'enrollment', JSON_OBJECT(
        'newLearners', 1200,
        'reRegistration', 1000
    ),
    'monthlyFees', JSON_OBJECT(
        'regular', JSON_OBJECT(
            'monthly', 1200,
            'annual', 13200,
            'discounted', 12540.00,
            'quarterly', 3600
        ),
        'withDiaper', JSON_OBJECT(
            'monthly', 1350,
            'annual', 14850,
            'discounted', 14107.50,
            'quarterly', 4050
        )
    ),
    'bankingDetails', JSON_OBJECT(
        'accountName', 'LITTLE BEE DAYCARE CRECHE',
        'bank', 'NEDBANK',
        'accountNumber', '125 248 9803',
        'branchCode', '198 765',
        'accountType', 'Current Account'
    ),
    'uniform', JSON_OBJECT(
        'shorts', 150,
        'golfShirt', 180,
        'jersey', 320,
        'tracksuits', 480,
        'sunHat', 150,
        'socks', 90,
        'schoolBag', 220,
        'beanie', 200
    ),
    'toiletries', JSON_ARRAY(
        'Baby wipes',
        'Nappies (if applicable)',
        'Cream',
        'Toilet paper',
        'Tissues',
        'Hand sanitizer'
    ),
    'importantNotes', JSON_ARRAY(
        'Fees are due by the 7th of each month.',
        'Late payment fee of R100 applies after the 7th.',
        'One month written notice required for withdrawal.',
        'Quarterly payments receive one month free.',
        'All children must bring toiletries monthly.'
    )
), 'published', NULL);

-- MEMIS Stationery List (sample data structure)
INSERT INTO content_items (institution_id, content_type_id, title, slug, data, status, created_by) VALUES
(2, 2, '2026 MEMIS Stationery List', 'memis-stationery-2026', JSON_OBJECT(
    'stationeryByGrade', JSON_OBJECT(
        'Grade 1', JSON_OBJECT(
            'supplies', JSON_ARRAY(
                'Chair Bag', 'Abacus', 'Apron (Orange colour)', 'Sharpener with closed Container',
                'From 100-pieces Wood puzzles', 'Clay for Art and Craft', '1lt yoghurt Container', '24 Stadler Pencils',
                '1*12 Twisters Crayon', 'Old Magazine', '3 *2 quire feint and margin counter book', '4 Pritt glue stick',
                '1*12 Pencil Crayon', '20 colour board (Hard)', '4*20 pocket flip file', '1 plastic folder (look like an envelope)',
                '1 Colouring Book 240 pages', '1 *72 Irish and Margin Exercise Book', '8*72 pages Feint margin Exercise Book', '1 Ruler',
                'Story Book', 'A4 White Board and Chalk board', '2*2 Quire Quad & Margin Counter Book', '2 * 500 Ream',
                'Scissors (Left or Right)', 'Oxford Primary Dictionary', 'Watercolour paint set with paintbrushes', '2 Erasers',
                'Markers (washable, set of 10)', 'Pharos Klein Woordboek'
            ),
            'textbooks', JSON_ARRAY(
                'Platinum Mathematics Grade 1',
                'platinum English home language grade 1',
                'platinum English home language (Reader) grade 1',
                'A re Ṥogeng Thari Mphato 1',
                'Day-by-day Life Skills Grade 1',
                'Afrikaans Sonder grense (Eerster Addisionale Taal) Graad 1',
                'Afrikaans Sonder grense (Eerster Addisionale Taal) Groot Boek Graad 1'
            )
        )
    ),
    'generalNotes', JSON_ARRAY(
        'N.B. EACH ITEM MUST BE MARKED INCLUDING CLOTHES. (We don''t accept unmarked stationery)',
        'Cover all the exercise books with paper cover only, we will return them for plastic cover.'
    )
), 'published', NULL);

-- Little Bee Stationery List (sample data structure)
INSERT INTO content_items (institution_id, content_type_id, title, slug, data, status, created_by) VALUES
(1, 2, '2026 Little Bee Stationery List', 'little-bee-stationery-2026', JSON_OBJECT(
    'stationeryByAge', JSON_OBJECT(
        '18 months - 3 years', JSON_OBJECT(
            'supplies', JSON_ARRAY(
                'Apron (Blue colour)', 'Chair Bag', '1 x Box of 24 Crayons', '1 x A4 Drawing Book',
                '2 x Toilet Paper Rolls', '1 x Box of Tissues', 'Play Dough', 'Wet Wipes',
                '1 x Bottle of Hand Sanitizer', '1 x Lunch Box', '1 x Water Bottle', 'Blanket for Nap Time',
                'Change of Clothes (in labeled bag)', 'Comfort Item (if needed)'
            ),
            'activities', JSON_ARRAY(
                'Sensory Play Materials', 'Large Chunky Crayons', 'Finger Paints (washable)',
                'Building Blocks', 'Simple Puzzles', 'Musical Instruments', 'Soft Books'
            )
        )
    ),
    'generalNotes', JSON_ARRAY(
        'All items must be clearly labeled with your child''s name',
        'Please replenish supplies as needed throughout the year',
        'Wet wipes and tissues are shared supplies for hygiene purposes',
        'Extra clothes should be weather-appropriate and in a labeled bag',
        'All art supplies should be washable and non-toxic'
    )
), 'published', NULL);

-- Sample Gallery Images
INSERT INTO media_files (institution_id, category_id, filename, original_name, file_path, thumbnail_path, alt_text, title, sort_order) VALUES
(1, 1, 'gallery-1.jpg', 'pyjama-party.jpg', '/assets/images/gallery/full-1.jpeg', '/assets/images/gallery/thumb-1.jpg', 'Children enjoying pyjama party', 'Pyjama Party Fun', 1),
(1, 1, 'gallery-2.jpg', 'learning-together.jpg', '/assets/images/gallery/full-2.jpeg', '/assets/images/gallery/thumb-2.jpg', 'Kids learning together', 'Learning Together', 2),
(1, 1, 'gallery-3.jpg', 'creative-activities.jpg', '/assets/images/gallery/full-3.jpeg', '/assets/images/gallery/thumb-3.jpg', 'Children doing creative activities', 'Creative Activities', 3),
(1, 1, 'gallery-4.jpg', 'outdoor-play.jpg', '/assets/images/gallery/full-4.jpeg', '/assets/images/gallery/thumb-4.jpg', 'Kids playing outdoors', 'Outdoor Play', 4),
(1, 1, 'gallery-5.jpg', 'group-activities.jpg', '/assets/images/gallery/full-5.jpeg', '/assets/images/gallery/thumb-5.jpg', 'Group activity time', 'Group Activities', 5),
(1, 1, 'gallery-6.jpg', 'educational-games.jpg', '/assets/images/gallery/full-6.jpeg', '/assets/images/gallery/thumb-6.jpg', 'Playing educational games', 'Educational Games', 6),
(1, 1, 'gallery-7.jpg', 'friendship-moments.jpg', '/assets/images/gallery/full-7.jpeg', '/assets/images/gallery/thumb-7.jpg', 'Children building friendships', 'Friendship Moments', 7),
(1, 1, 'gallery-8.jpg', 'happy-children.jpg', '/assets/images/gallery/full-8.jpeg', '/assets/images/gallery/thumb-8.jpg', 'Happy smiling children', 'Happy Children', 8);

-- Hero Features for both institutions
INSERT INTO content_items (institution_id, content_type_id, title, slug, data, status, created_by) VALUES
(1, 5, 'Little Bee Hero Features', 'daycare-hero-features', JSON_OBJECT(
    'features', JSON_ARRAY(
        JSON_OBJECT('icon', 'Baby', 'title', 'Ages 18 months - 6 years', 'description', 'Age-appropriate programs for every development stage'),
        JSON_OBJECT('icon', 'Clock', 'title', 'Flexible Hours', 'description', 'Open 6:00 AM - 6:00 PM to fit your schedule'),
        JSON_OBJECT('icon', 'GraduationCap', 'title', 'School Readiness', 'description', 'Comprehensive Grade R preparation program')
    ),
    'highlightWords', JSON_ARRAY('nurture', 'grow', 'learn', 'play', 'develop')
), 'published', NULL),

(2, 5, 'MEMIS Hero Features', 'memis-hero-features', JSON_OBJECT(
    'features', JSON_ARRAY(
        JSON_OBJECT('icon', 'GraduationCap', 'title', 'Grade 1-5 Excellence', 'description', 'Quality primary education foundation'),
        JSON_OBJECT('icon', 'BookOpen', 'title', 'Core Curriculum', 'description', 'Mathematics, English, Life Skills & Languages'),
        JSON_OBJECT('icon', 'Users', 'title', 'Qualified Teachers', 'description', 'Experienced educators dedicated to your child')
    ),
    'highlightWords', JSON_ARRAY('excel', 'achieve', 'learn', 'grow', 'succeed')
), 'published', NULL);

-- About Features for both institutions
INSERT INTO content_items (institution_id, content_type_id, title, slug, data, status, created_by) VALUES
(1, 6, 'Little Bee About Features', 'daycare-about-features', JSON_OBJECT(
    'features', JSON_ARRAY(
        JSON_OBJECT('icon', 'Target', 'title', 'Play-Based Learning', 'description', 'Age-appropriate curriculum', 'accentColor', 'border-accent-green'),
        JSON_OBJECT('icon', 'Shield', 'title', 'Safe Environment', 'description', 'Secure and nurturing space'),
        JSON_OBJECT('icon', 'Users', 'title', 'Experienced Caregivers', 'description', 'Qualified early childhood professionals'),
        JSON_OBJECT('icon', 'Star', 'title', 'Individual Growth', 'description', 'Personalized attention for each child')
    )
), 'published', NULL),

(2, 6, 'MEMIS About Features', 'memis-about-features', JSON_OBJECT(
    'features', JSON_ARRAY(
        JSON_OBJECT('icon', 'GraduationCap', 'title', 'Academic Excellence', 'description', 'Quality primary education', 'accentColor', 'border-accent-green'),
        JSON_OBJECT('icon', 'BookOpen', 'title', 'Core Subjects', 'description', 'Mathematics, English, Life Skills'),
        JSON_OBJECT('icon', 'UserCheck', 'title', 'Qualified Teachers', 'description', 'Experienced primary educators'),
        JSON_OBJECT('icon', 'Award', 'title', 'Character Building', 'description', 'Values-based education')
    )
), 'published', NULL);

-- ============================================================================
-- VIEWS FOR EASY DATA ACCESS (PHP BACKEND OPTIMIZED)
-- ============================================================================

-- View for published content with institution details
CREATE VIEW published_content AS
SELECT 
    ci.id,
    ci.title,
    ci.slug,
    ci.data,
    ci.metadata,
    ci.sort_order,
    ci.updated_at,
    i.code as institution_code,
    i.display_name as institution_name,
    ct.name as content_type,
    ct.slug as content_type_slug,
    ct.component_name,
    cc.name as category_name,
    cc.slug as category_slug
FROM content_items ci
JOIN institutions i ON ci.institution_id = i.id
JOIN content_types ct ON ci.content_type_id = ct.id
JOIN content_categories cc ON ct.category_id = cc.id
WHERE ci.status = 'published' AND i.is_active = TRUE
AND (ci.publish_date IS NULL OR ci.publish_date <= NOW())
AND (ci.expire_date IS NULL OR ci.expire_date > NOW());

-- View for media files with category information
CREATE VIEW media_with_details AS
SELECT 
    mf.*,
    i.code as institution_code,
    i.display_name as institution_name,
    mc.name as category_name,
    mc.slug as category_slug
FROM media_files mf
LEFT JOIN institutions i ON mf.institution_id = i.id
LEFT JOIN media_categories mc ON mf.category_id = mc.id
WHERE mf.is_public = TRUE;

-- View for gallery images with media details
CREATE VIEW gallery_with_media AS
SELECT 
    gi.*,
    mf.filename,
    mf.file_path,
    mf.thumbnail_path,
    mf.alt_text,
    mf.title as media_title,
    mf.width,
    mf.height,
    i.code as institution_code
FROM gallery_images gi
JOIN media_files mf ON gi.media_file_id = mf.id
JOIN institutions i ON gi.institution_id = i.id
WHERE mf.is_public = TRUE
ORDER BY gi.sort_order, gi.created_at DESC;

-- ============================================================================
-- INDEXES FOR PERFORMANCE (cPanel MySQL Optimized)
-- ============================================================================

CREATE INDEX idx_content_institution_type ON content_items(institution_id, content_type_id);
CREATE INDEX idx_content_status ON content_items(status);
CREATE INDEX idx_content_slug ON content_items(slug);
CREATE INDEX idx_content_published ON content_items(publish_date, expire_date);
CREATE INDEX idx_media_institution ON media_files(institution_id);
CREATE INDEX idx_media_category ON media_files(category_id);
CREATE INDEX idx_media_public ON media_files(is_public);
CREATE INDEX idx_gallery_institution ON gallery_images(institution_id);
CREATE INDEX idx_gallery_featured ON gallery_images(is_featured);
CREATE INDEX idx_content_updated ON content_items(updated_at);
CREATE INDEX idx_admin_sessions_activity ON admin_sessions(last_activity);
CREATE INDEX idx_system_settings_public ON system_settings(is_public);

-- ============================================================================
-- STORED PROCEDURES FOR PHP BACKEND
-- ============================================================================

DELIMITER //

-- Get content by institution and type (most common query)
CREATE PROCEDURE GetContentByInstitutionAndType(
    IN inst_code VARCHAR(20),
    IN content_type_slug VARCHAR(100)
)
BEGIN
    SELECT * FROM published_content 
    WHERE institution_code = inst_code 
    AND content_type_slug = content_type_slug
    ORDER BY sort_order, updated_at DESC;
END //

-- Get media by institution and category
CREATE PROCEDURE GetMediaByInstitutionAndCategory(
    IN inst_code VARCHAR(20),
    IN cat_slug VARCHAR(100)
)
BEGIN
    SELECT * FROM media_with_details 
    WHERE institution_code = inst_code 
    AND category_slug = cat_slug
    ORDER BY sort_order, created_at DESC;
END //

-- Get gallery images for frontend
CREATE PROCEDURE GetGalleryImages(
    IN inst_code VARCHAR(20),
    IN limit_count INT,
    IN offset_count INT
)
BEGIN
    SELECT * FROM gallery_with_media 
    WHERE institution_code = inst_code
    ORDER BY sort_order, created_at DESC
    LIMIT limit_count OFFSET offset_count;
END //

-- Get all published content for an institution (for API)
CREATE PROCEDURE GetInstitutionContent(
    IN inst_code VARCHAR(20)
)
BEGIN
    SELECT 
        content_type_slug,
        component_name,
        title,
        slug,
        data,
        updated_at
    FROM published_content 
    WHERE institution_code = inst_code
    ORDER BY category_name, sort_order;
END //

-- Clean up expired sessions (for PHP session management)
CREATE PROCEDURE CleanupExpiredSessions()
BEGIN
    DELETE FROM admin_sessions 
    WHERE last_activity < DATE_SUB(NOW(), INTERVAL 24 HOUR);
END //

DELIMITER ;

-- ============================================================================
-- API ENDPOINTS DOCUMENTATION (for PHP implementation)
-- ============================================================================

/*
RECOMMENDED PHP API ENDPOINTS:

PUBLIC ENDPOINTS (no authentication required):
- GET /api/institutions - List all active institutions
- GET /api/content/{institution_code} - Get all published content for institution
- GET /api/content/{institution_code}/{content_type} - Get specific content type
- GET /api/gallery/{institution_code} - Get gallery images
- GET /api/settings/public - Get public system settings

ADMIN ENDPOINTS (authentication required):
- POST /api/auth/login - Admin login
- POST /api/auth/logout - Admin logout
- GET /api/admin/content - List all content (with filters)
- POST /api/admin/content - Create new content
- PUT /api/admin/content/{id} - Update content
- DELETE /api/admin/content/{id} - Delete content
- POST /api/admin/media/upload - Upload media files
- GET /api/admin/media - List media files
- PUT /api/admin/media/{id} - Update media details
- DELETE /api/admin/media/{id} - Delete media file
- GET /api/admin/users - List admin users
- POST /api/admin/users - Create admin user
- PUT /api/admin/users/{id} - Update admin user

SAMPLE PHP USAGE:
// Get fee structure for daycare
$content = $db->query("CALL GetContentByInstitutionAndType('daycare', 'fee-structure')");

// Get gallery images
$images = $db->query("CALL GetGalleryImages('daycare', 12, 0)");

// Get all content for React app
$allContent = $db->query("CALL GetInstitutionContent('daycare')");
*/

-- ============================================================================
-- DEFAULT ADMIN USER (CHANGE PASSWORD IMMEDIATELY)
-- ============================================================================

-- Insert default admin (password: admin123 - CHANGE THIS!)
INSERT INTO admin_users (username, email, password_hash, full_name, role) VALUES
('admin', 'admin@littlebeedaycare.co.za', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'System Administrator', 'super_admin');

-- ============================================================================
-- CPANEL COMPATIBILITY NOTES
-- ============================================================================

/*
CPANEL 130.0.3 COMPATIBILITY:
✅ MySQL 8.0+ compatible
✅ JSON data type supported
✅ UTF-8 character set (utf8mb4_unicode_ci recommended)
✅ InnoDB engine (default)
✅ Foreign key constraints enabled
✅ Views and stored procedures supported
✅ Index optimization for shared hosting

RECOMMENDED CPANEL SETTINGS:
- Database collation: utf8mb4_unicode_ci
- PHP version: 8.1 or higher
- Memory limit: 256MB minimum
- Upload max filesize: 10MB
- Post max size: 10MB
- Max execution time: 60 seconds

FILE STRUCTURE FOR CPANEL:
/public_html/
├── api/                 (PHP backend files)
├── admin/               (Admin dashboard)
├── assets/              (Static files)
│   ├── images/
│   ├── uploads/         (User uploaded media)
│   └── pdfs/
└── [React build files]  (Frontend)

RECOMMENDED PHP LIBRARIES:
- PDO for database connections
- JWT for authentication
- Intervention/Image for image processing
- PHPMailer for email notifications
*/
