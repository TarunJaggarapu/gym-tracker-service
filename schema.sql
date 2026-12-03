-- Requires MySQL 8.0.16 or later for enforced CHECK constraints.
-- IF NOT EXISTS lets you run this setup again without replacing existing data.
CREATE DATABASE IF NOT EXISTS gym_tracker
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_0900_ai_ci;

USE gym_tracker;
