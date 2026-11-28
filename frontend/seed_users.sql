USE cravedash_user;
UPDATE users SET password = '$2a$10$qG6nbu.3T0fAh2L5cnB8i.qNBuIP5DfbotiUFVILpuVV2c4PLyHqG' WHERE username = 'varshini01';
INSERT INTO users (username, email, password, role, phone, address) 
VALUES ('john_customer', 'john@cravedash.com', '$2a$10$qG6nbu.3T0fAh2L5cnB8i.qNBuIP5DfbotiUFVILpuVV2c4PLyHqG', 'CUSTOMER', '9876543210', 'Indiranagar, Bengaluru')
ON DUPLICATE KEY UPDATE password = VALUES(password);
INSERT INTO users (username, email, password, role, phone, address) 
VALUES ('biryani_partner', 'partner@royalbiryani.com', '$2a$10$qG6nbu.3T0fAh2L5cnB8i.qNBuIP5DfbotiUFVILpuVV2c4PLyHqG', 'RESTAURANT', '9876511223', 'Indiranagar, Bengaluru')
ON DUPLICATE KEY UPDATE password = VALUES(password);
SELECT id, username, email, role FROM users;
