INSERT INTO users (id, username, password, role) VALUES
(1, 'citizen1', 'password123', 'citizen'),
(2, 'staff1', 'password123', 'staff');

INSERT INTO certificate_requests (id, user_id, certificate_type, status, created_at) VALUES
(1, 1, 'Barangay Clearance', 'pending', NOW()),
(2, 1, 'Certificate of Good Moral Character', 'approved', NOW()),
(3, 2, 'Barangay Certificate', 'pending', NOW());