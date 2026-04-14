create database admin;


  CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  is_admin BOOLEAN NOT NULL DEFAULT false
);



INSERT INTO users (email, password, is_admin) VALUES
('adham@gmail.com', '1234', false),
('akmal@gmail.com', '12345', true),
('abbos@gmail.com', 'kldfa', false),
('malik11@gmail.com', 'fkfa', false),
('gulam33@gmail.com', 'fakjnf', false),
('bobur@gmail.com', 'kjgnd', true),
('mamurjon@gmail.com', 'ruih', false),
('asadbek@gmail.com', 'iref', false),
('dilshod@gmail.com', 'iefef', false),
('foziljon@gmail.com', 'eiedh', false);
