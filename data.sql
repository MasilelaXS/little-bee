-- Little Bee Daycare & MEMIS Primary School Database Schema
-- Created: August 21, 2025
-- Purpose: Backend database structure for educational institution website

-- Drop existing tables if they exist (in reverse dependency order)
DROP TABLE IF EXISTS gallery_images;
DROP TABLE IF EXISTS fee_structure_items;
DROP TABLE IF EXISTS fee_structures;
DROP TABLE IF EXISTS curriculum_items;
DROP TABLE IF EXISTS curriculum;
DROP TABLE IF EXISTS features;
DROP TABLE IF EXISTS institutions;
DROP TABLE IF EXISTS users;

-- Users table for admin authentication
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'editor') DEFAULT 'editor',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Institutions table (Little Bee Daycare, MEMIS Primary School)
CREATE TABLE institutions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    description TEXT,
    hero_title VARCHAR(200),
    hero_subtitle TEXT,
    about_description TEXT,
    contact_phone VARCHAR(20),
    contact_email VARCHAR(100),
    contact_address TEXT,
    logo_url VARCHAR(255),
    application_form_url VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Features table (Hero features, About features)
CREATE TABLE features (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT NOT NULL,
    feature_type ENUM('hero', 'about') NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(50),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE CASCADE,
    INDEX idx_institution_type (institution_id, feature_type),
    INDEX idx_sort_order (sort_order)
);

-- Curriculum table (Subjects by Grade, Programs by Age)
CREATE TABLE curriculum (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    description TEXT,
    curriculum_type ENUM('subjects_by_grade', 'programs_by_age') NOT NULL,
    status ENUM('draft', 'published', 'archived') DEFAULT 'published',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE CASCADE,
    UNIQUE KEY unique_institution_type (institution_id, curriculum_type),
    INDEX idx_institution (institution_id),
    INDEX idx_status (status)
);

-- Curriculum items table (Individual subjects/programs)
CREATE TABLE curriculum_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    curriculum_id INT NOT NULL,
    grade_or_age VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    color VARCHAR(7), -- Hex color code
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (curriculum_id) REFERENCES curriculum(id) ON DELETE CASCADE,
    INDEX idx_curriculum_grade (curriculum_id, grade_or_age),
    INDEX idx_sort_order (sort_order)
);

-- Fee structures table
CREATE TABLE fee_structures (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    academic_year VARCHAR(10) NOT NULL, -- e.g., "2026"
    status ENUM('draft', 'published', 'archived') DEFAULT 'published',
    banking_account_name VARCHAR(100),
    banking_bank VARCHAR(100),
    banking_account_number VARCHAR(50),
    banking_branch_code VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE CASCADE,
    UNIQUE KEY unique_institution_year (institution_id, academic_year),
    INDEX idx_institution (institution_id),
    INDEX idx_year (academic_year)
);

-- Fee structure items table (enrollment, monthly fees, etc.)
CREATE TABLE fee_structure_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    fee_structure_id INT NOT NULL,
    item_type ENUM('enrollment', 'monthly', 'uniform', 'stationery', 'note') NOT NULL,
    item_category VARCHAR(50), -- e.g., 'new_learners', 'regular', 'with_diaper'
    item_name VARCHAR(100) NOT NULL,
    amount DECIMAL(10,2),
    payment_frequency ENUM('once', 'monthly', 'quarterly', 'annual'),
    discount_percentage DECIMAL(5,2) DEFAULT 0.00,
    discounted_amount DECIMAL(10,2),
    description TEXT,
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (fee_structure_id) REFERENCES fee_structures(id) ON DELETE CASCADE,
    INDEX idx_fee_structure_type (fee_structure_id, item_type),
    INDEX idx_sort_order (sort_order)
);

-- Gallery images table
CREATE TABLE gallery_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT NOT NULL,
    filename VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255),
    title VARCHAR(200) NOT NULL,
    alt_text VARCHAR(255),
    caption TEXT,
    category VARCHAR(50), -- e.g., 'Learning Activities', 'Outdoor Activities'
    file_path VARCHAR(500) NOT NULL, -- Path to full image: /assets/images/gallery/full-{id}.{ext}
    thumbnail_path VARCHAR(500) NOT NULL, -- Path to thumbnail: /assets/images/gallery/thumb-{id}.{ext}
    file_size INT, -- File size in bytes
    image_width INT,
    image_height INT,
    thumbnail_width INT DEFAULT 300,
    thumbnail_height INT DEFAULT 300,
    mime_type VARCHAR(100),
    sort_order INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    uploaded_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_institution (institution_id),
    INDEX idx_category (category),
    INDEX idx_featured (is_featured),
    INDEX idx_sort_order (sort_order),
    INDEX idx_active (is_active)
);

-- Insert default data

-- Insert institutions
INSERT INTO institutions (code, name, display_name, description, hero_title, hero_subtitle, about_description, contact_phone, contact_email, contact_address, logo_url, application_form_url) VALUES
('daycare', 'Little Bee Daycare', 'Little Bee Daycare', 'A nurturing environment for early childhood development', 'Welcome to Little Bee Daycare', 'Where little minds grow and flourish through play, learning, and care', 'Little Bee Daycare provides a safe, nurturing environment where children can explore, learn, and develop essential skills for their future educational journey.', '+27 12 345 6789', 'info@littlebeedaycare.co.za', '123 Learning Street, Education City, Gauteng, 1234', '/assets/images/logos/logo-desktop.png', '/assets/pdfs/application-forms-little-bee-2026.pdf'),
('memis', 'MEMIS Primary School', 'MEMIS Primary School', 'Excellence in primary education with innovative learning approaches', 'MEMIS Primary School', 'Building tomorrow''s leaders through quality education and character development', 'MEMIS Primary School is committed to providing excellent primary education that develops both academic excellence and strong character in our learners.', '+27 12 987 6543', 'admin@memisprimary.co.za', '456 Education Avenue, Learning District, Gauteng, 5678', '/assets/images/logos/memis.jpg', '/assets/pdfs/application-forms-memis-2026.pdf');

-- Insert hero features for Little Bee Daycare
INSERT INTO features (institution_id, feature_type, title, description, icon, sort_order) VALUES
(1, 'hero', 'Safe Environment', 'Secure and supervised play areas with qualified caregivers', 'shield', 1),
(1, 'hero', 'Learning Through Play', 'Educational activities designed for early childhood development', 'palette', 2),
(1, 'hero', 'Nutritious Meals', 'Healthy, balanced meals and snacks provided daily', 'utensils', 3);

-- Insert about features for Little Bee Daycare  
INSERT INTO features (institution_id, feature_type, title, description, icon, sort_order) VALUES
(1, 'about', 'Qualified Staff', 'Experienced and trained early childhood development practitioners', 'user-graduate', 1),
(1, 'about', 'Individual Attention', 'Small class sizes ensuring personalized care for each child', 'heart', 2),
(1, 'about', 'Flexible Hours', 'Extended operating hours to accommodate working parents', 'clock', 3),
(1, 'about', 'Development Programs', 'Age-appropriate programs focusing on cognitive and social skills', 'seedling', 4);

-- Insert hero features for MEMIS Primary School
INSERT INTO features (institution_id, feature_type, title, description, icon, sort_order) VALUES
(2, 'hero', 'Academic Excellence', 'High-quality education with proven results', 'trophy', 1),
(2, 'hero', 'Innovative Teaching', 'Modern teaching methods and technology integration', 'lightbulb', 2),
(2, 'hero', 'Character Building', 'Values-based education developing responsible citizens', 'star', 3);

-- Insert about features for MEMIS Primary School
INSERT INTO features (institution_id, feature_type, title, description, icon, sort_order) VALUES
(2, 'about', 'Experienced Teachers', 'Qualified educators committed to student success', 'chalkboard-teacher', 1),
(2, 'about', 'Small Classes', 'Optimal teacher-to-student ratios for better learning', 'book', 2),
(2, 'about', 'Extra-Curricular', 'Sports, arts, and cultural activities for holistic development', 'futbol', 3),
(2, 'about', 'Parent Partnership', 'Strong collaboration between school and families', 'handshake', 4);

-- Insert curriculum for Little Bee Daycare (Programs by Age)
INSERT INTO curriculum (institution_id, title, slug, description, curriculum_type) VALUES
(1, 'Early Childhood Programs', 'early-childhood-programs', 'Age-appropriate programs designed for optimal early childhood development', 'programs_by_age');

-- Insert curriculum items for Little Bee Daycare
INSERT INTO curriculum_items (curriculum_id, grade_or_age, name, description, icon, color, sort_order) VALUES
(1, 'Baby Bees (6 months - 18 months)', 'Sensory Play', 'Stimulating sensory development through safe exploration', 'baby', '#FF6B6B', 1),
(1, 'Baby Bees (6 months - 18 months)', 'Music & Movement', 'Gentle music and movement activities for motor development', 'music', '#4ECDC4', 2),
(1, 'Busy Bees (18 months - 3 years)', 'Creative Play', 'Art and craft activities to develop creativity and fine motor skills', 'palette', '#45B7D1', 1),
(1, 'Busy Bees (18 months - 3 years)', 'Story Time', 'Interactive storytelling to develop language and listening skills', 'book', '#96CEB4', 2),
(1, 'Busy Bees (18 months - 3 years)', 'Outdoor Exploration', 'Nature-based learning and physical development', 'tree', '#FFEAA7', 3),
(1, 'Worker Bees (3 - 4 years)', 'Pre-Literacy Skills', 'Foundation skills for reading and writing', 'pencil', '#DDA0DD', 1),
(1, 'Worker Bees (3 - 4 years)', 'Number Concepts', 'Basic mathematical concepts through play', 'calculator', '#74B9FF', 2),
(1, 'Worker Bees (3 - 4 years)', 'Social Skills', 'Developing friendship and cooperation skills', 'users', '#FD79A8', 3);

-- Insert curriculum for MEMIS Primary School (Subjects by Grade)
INSERT INTO curriculum (institution_id, title, slug, description, curriculum_type) VALUES
(2, 'Primary School Curriculum', 'primary-school-curriculum', 'Comprehensive academic program aligned with national curriculum standards', 'subjects_by_grade');

-- Insert curriculum items for MEMIS Primary School
INSERT INTO curriculum_items (curriculum_id, grade_or_age, name, description, icon, color, sort_order) VALUES
(2, 'Grade R', 'Literacy Development', 'Foundation phase reading and writing skills', 'book', '#3498DB', 1),
(2, 'Grade R', 'Numeracy Skills', 'Basic mathematical concepts and number recognition', 'calculator', '#E74C3C', 2),
(2, 'Grade R', 'Creative Arts', 'Art, music, and dramatic play activities', 'palette', '#F39C12', 3),
(2, 'Grade 1', 'Home Language', 'First language development and communication', 'comment', '#2ECC71', 1),
(2, 'Grade 1', 'First Additional Language', 'Second language introduction and basics', 'globe', '#9B59B6', 2),
(2, 'Grade 1', 'Mathematics', 'Foundation mathematical concepts and problem solving', 'plus', '#E67E22', 3),
(2, 'Grade 1', 'Life Skills', 'Personal and social development', 'star', '#1ABC9C', 4),
(2, 'Grade 2', 'Home Language', 'Advanced language skills and reading comprehension', 'book-open', '#2ECC71', 1),
(2, 'Grade 2', 'First Additional Language', 'Expanded vocabulary and basic communication', 'comments', '#9B59B6', 2),
(2, 'Grade 2', 'Mathematics', 'Number operations and geometric concepts', 'shapes', '#E67E22', 3),
(2, 'Grade 2', 'Life Skills', 'Community awareness and health education', 'home', '#1ABC9C', 4),
(2, 'Grade 3', 'Home Language', 'Complex reading and creative writing', 'edit', '#2ECC71', 1),
(2, 'Grade 3', 'First Additional Language', 'Conversational skills and grammar', 'comment-dots', '#9B59B6', 2),
(2, 'Grade 3', 'Mathematics', 'Multiplication, division, and data handling', 'chart-bar', '#E67E22', 3),
(2, 'Grade 3', 'Life Skills', 'History, geography, and natural sciences', 'globe-africa', '#1ABC9C', 4),
(2, 'Grade 4', 'Home Language', 'Literature appreciation and advanced writing', 'book', '#2ECC71', 1),
(2, 'Grade 4', 'First Additional Language', 'Fluent communication and comprehension', 'comment', '#9B59B6', 2),
(2, 'Grade 4', 'Mathematics', 'Fractions, decimals, and measurement', 'ruler', '#E67E22', 3),
(2, 'Grade 4', 'Natural Sciences', 'Scientific method and investigation', 'microscope', '#3498DB', 4),
(2, 'Grade 4', 'Social Sciences', 'History and geography studies', 'landmark', '#95A5A6', 5),
(2, 'Grade 5', 'Home Language', 'Critical thinking and analytical writing', 'brain', '#2ECC71', 1),
(2, 'Grade 5', 'First Additional Language', 'Advanced grammar and literature', 'pencil', '#9B59B6', 2),
(2, 'Grade 5', 'Mathematics', 'Percentages, ratios, and algebraic thinking', 'calculator', '#E67E22', 3),
(2, 'Grade 5', 'Natural Sciences', 'Advanced scientific concepts and experiments', 'flask', '#3498DB', 4),
(2, 'Grade 5', 'Social Sciences', 'Complex historical and geographical concepts', 'map', '#95A5A6', 5);

-- Insert fee structures
INSERT INTO fee_structures (institution_id, title, slug, academic_year, banking_account_name, banking_bank, banking_account_number, banking_branch_code) VALUES
(1, 'Little Bee Daycare Fees 2026', 'little-bee-fees-2026', '2026', 'Little Bee Daycare (Pty) Ltd', 'Standard Bank', '12345678901', '051001'),
(2, 'MEMIS Primary School Fees 2026', 'memis-fees-2026', '2026', 'MEMIS Primary School', 'FNB', '98765432109', '250655');

-- Insert fee structure items for Little Bee Daycare
INSERT INTO fee_structure_items (fee_structure_id, item_type, item_category, item_name, amount, payment_frequency, discount_percentage, discounted_amount, sort_order) VALUES
-- Enrollment fees
(1, 'enrollment', 'new_learners', 'New Learners Enrollment', 500.00, 'once', 0.00, 500.00, 1),
(1, 'enrollment', 're_registration', 'Re-registration Fee', 250.00, 'once', 0.00, 250.00, 2),
-- Monthly fees - Regular
(1, 'monthly', 'regular', 'Regular Care - Monthly', 1800.00, 'monthly', 0.00, 1800.00, 1),
(1, 'monthly', 'regular', 'Regular Care - Quarterly', 5400.00, 'quarterly', 0.00, 5400.00, 2),
(1, 'monthly', 'regular', 'Regular Care - Annual', 21600.00, 'annual', 0.00, 21600.00, 3),
(1, 'monthly', 'regular', 'Regular Care - Annual (5% Discount)', 21600.00, 'annual', 5.00, 20520.00, 4),
-- Monthly fees - With Diaper Service
(1, 'monthly', 'with_diaper', 'With Diaper Service - Monthly', 2100.00, 'monthly', 0.00, 2100.00, 1),
(1, 'monthly', 'with_diaper', 'With Diaper Service - Quarterly', 6300.00, 'quarterly', 0.00, 6300.00, 2),
(1, 'monthly', 'with_diaper', 'With Diaper Service - Annual', 25200.00, 'annual', 0.00, 25200.00, 3),
(1, 'monthly', 'with_diaper', 'With Diaper Service - Annual (5% Discount)', 25200.00, 'annual', 5.00, 23940.00, 4);

-- Insert fee structure items for MEMIS Primary School
INSERT INTO fee_structure_items (fee_structure_id, item_type, item_category, item_name, amount, payment_frequency, discount_percentage, discounted_amount, sort_order) VALUES
-- Enrollment fees
(2, 'enrollment', 'new_learners', 'New Learners Enrollment', 1200.00, 'once', 0.00, 1200.00, 1),
(2, 'enrollment', 're_registration', 'Re-registration Fee', 800.00, 'once', 0.00, 800.00, 2),
-- Monthly fees
(2, 'monthly', 'grades_r_to_5', 'School Fees - Monthly', 2500.00, 'monthly', 0.00, 2500.00, 1),
(2, 'monthly', 'grades_r_to_5', 'School Fees - Annual', 30000.00, 'annual', 0.00, 30000.00, 2),
(2, 'monthly', 'grades_r_to_5', 'School Fees - Annual (5% Discount)', 30000.00, 'annual', 5.00, 28500.00, 3);

-- Insert sample gallery images
INSERT INTO gallery_images (institution_id, filename, original_filename, title, alt_text, caption, category, file_path, thumbnail_path, file_size, image_width, image_height, mime_type, sort_order, is_featured) VALUES
(1, 'full-1.jpeg', 'classroom-activities.jpg', 'Creative Learning Time', 'Children engaged in creative learning activities', 'Our little ones exploring creativity through hands-on learning activities', 'Learning Activities', '/assets/images/gallery/full-1.jpeg', '/assets/images/gallery/thumb-1.jpg', 245760, 1200, 800, 'image/jpeg', 1, TRUE),
(1, 'full-2.jpeg', 'outdoor-play.jpg', 'Outdoor Adventure', 'Children playing in outdoor playground', 'Safe outdoor play area where children develop gross motor skills', 'Outdoor Activities', '/assets/images/gallery/full-2.jpeg', '/assets/images/gallery/thumb-2.jpg', 198432, 1200, 800, 'image/jpeg', 2, FALSE),
(1, 'full-3.jpeg', 'arts-crafts.jpg', 'Arts and Crafts', 'Children doing arts and crafts activities', 'Developing fine motor skills through creative arts and crafts', 'Arts & Crafts', '/assets/images/gallery/full-3.jpeg', '/assets/images/gallery/thumb-3.jpg', 201856, 1200, 800, 'image/jpeg', 3, FALSE),
(1, 'full-4.jpeg', 'story-time.jpg', 'Story Time Circle', 'Children listening to stories in circle time', 'Building language skills through interactive storytelling', 'Learning Activities', '/assets/images/gallery/full-4.jpeg', '/assets/images/gallery/thumb-4.jpg', 187392, 1200, 800, 'image/jpeg', 4, TRUE),
(1, 'full-5.jpeg', 'snack-time.jpg', 'Healthy Snack Time', 'Children enjoying nutritious snacks', 'Promoting healthy eating habits with nutritious meals and snacks', 'Daily Routines', '/assets/images/gallery/full-5.jpeg', '/assets/images/gallery/thumb-5.jpg', 165234, 1200, 800, 'image/jpeg', 5, FALSE),
(2, 'full-6.jpeg', 'classroom-learning.jpg', 'Interactive Learning', 'Students participating in interactive classroom activities', 'Engaging lessons that make learning fun and effective', 'Classroom', '/assets/images/gallery/full-6.jpeg', '/assets/images/gallery/thumb-6.jpg', 234567, 1200, 800, 'image/jpeg', 1, TRUE),
(2, 'full-7.jpeg', 'science-experiment.jpg', 'Science Laboratory', 'Students conducting science experiments', 'Hands-on science experiments that bring learning to life', 'Learning Activities', '/assets/images/gallery/full-7.jpeg', '/assets/images/gallery/thumb-7.jpg', 276543, 1200, 800, 'image/jpeg', 2, FALSE),
(2, 'full-8.jpeg', 'sports-field.jpg', 'Sports Activities', 'Students participating in sports activities', 'Physical education and sports development for healthy living', 'Outdoor Activities', '/assets/images/gallery/full-8.jpeg', '/assets/images/gallery/thumb-8.jpg', 298765, 1200, 800, 'image/jpeg', 3, TRUE),
(2, 'full-9.jpeg', 'graduation-day.jpg', 'Graduation Celebration', 'Students celebrating their academic achievements', 'Celebrating our students achievements and milestones', 'Special Events', '/assets/images/gallery/full-9.jpeg', '/assets/images/gallery/thumb-8.jpg', 312456, 1200, 800, 'image/jpeg', 4, FALSE);

-- Insert default admin user (password: 'admin123' - change this in production!)
INSERT INTO users (username, email, password_hash, full_name, role) VALUES
('admin', 'admin@littlebee.co.za', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrator', 'admin');

-- Create indexes for better performance
CREATE INDEX idx_features_institution_type_order ON features(institution_id, feature_type, sort_order);
CREATE INDEX idx_curriculum_items_curriculum_grade_order ON curriculum_items(curriculum_id, grade_or_age, sort_order);
CREATE INDEX idx_fee_items_structure_type_order ON fee_structure_items(fee_structure_id, item_type, sort_order);
CREATE INDEX idx_gallery_institution_category_order ON gallery_images(institution_id, category, sort_order);
CREATE INDEX idx_gallery_featured ON gallery_images(is_featured, sort_order);
