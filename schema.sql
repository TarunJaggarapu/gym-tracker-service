-- Requires MySQL 8.0.16 or later for enforced CHECK constraints.
-- IF NOT EXISTS lets you run this setup again without replacing existing data.
CREATE DATABASE IF NOT EXISTS gym_tracker
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_0900_ai_ci;

USE gym_tracker;

-- Members are created first so workouts can reference their IDs.
CREATE TABLE IF NOT EXISTS members (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  fitness_goal TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT chk_members_name CHECK (name REGEXP '[^[:space:]]'),
  CONSTRAINT chk_members_fitness_goal CHECK (fitness_goal REGEXP '[^[:space:]]')
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;

-- Each workout belongs to one member. RESTRICT protects workout history.
CREATE TABLE IF NOT EXISTS workouts (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  member_id INT UNSIGNED NOT NULL,
  exercise_name VARCHAR(150) NOT NULL,
  sets INT NOT NULL,
  reps INT NOT NULL,
  weight DECIMAL(10, 3) NOT NULL,
  status ENUM('Pending', 'Completed') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_workouts_member FOREIGN KEY (member_id)
    REFERENCES members (id) ON DELETE RESTRICT,
  CONSTRAINT chk_workouts_exercise_name CHECK (exercise_name REGEXP '[^[:space:]]'),
  CONSTRAINT chk_workouts_sets CHECK (sets > 0),
  CONSTRAINT chk_workouts_reps CHECK (reps > 0),
  CONSTRAINT chk_workouts_weight CHECK (weight >= 0),
  -- Also reject the empty value MySQL can substitute for an invalid ENUM in non-strict mode.
  CONSTRAINT chk_workouts_status CHECK (status IN ('Pending', 'Completed'))
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;
