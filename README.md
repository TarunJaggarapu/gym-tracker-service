# Gym Tracker Service

This repository contains the Express backend for Gym Tracker. The MySQL schema
can be initialized independently of the APIs. Member data is still held in
memory, and the workout endpoint still returns the submitted entry without
storing it. Connecting Express to MySQL is a separate step.

## Set up the local database

1. Start your local MySQL server using the service manager or control panel
   provided by your installation. Use MySQL 8.0.16 or later for enforced
   `CHECK` constraints. You also need the `mysql` command-line client and a
   MySQL account with permission to create the database and its tables.
2. Open a terminal in the repository root, where `schema.sql` is located.
   Replace `YOUR_MYSQL_USER` with your MySQL username. Enter your password at the
   prompt.

   ```sh
   mysql -u YOUR_MYSQL_USER -p < schema.sql
   ```

3. Open a MySQL session with `mysql -u YOUR_MYSQL_USER -p`. Run the following
   statements at the `mysql>` prompt.

   ```sql
   SELECT VERSION();
   USE gym_tracker;
   SHOW TABLES;
   SHOW CREATE TABLE members;
   SHOW CREATE TABLE workouts;
   ```

   On a fresh database, expect two tables, `members` and `workouts`. The
   workout definition should show a foreign key to `members.id`,
   `ON DELETE RESTRICT`, and the `Pending` default.

You can rerun the setup command. Each object is created only if it is missing,
so existing rows are preserved. Changes to existing table definitions require
a separate migration.

## Test the schema locally

Use a disposable local MySQL instance for this exercise because the sample
rows stay in the database. After setup, run these statements in one MySQL
session. `LAST_INSERT_ID()` gives you the ID MySQL just generated in that
session.

```sql
USE gym_tracker;

INSERT INTO members (name, fitness_goal)
VALUES ('Sample Member', 'Build strength');
SET @member_id = LAST_INSERT_ID();

INSERT INTO workouts (member_id, exercise_name, sets, reps, weight)
VALUES (@member_id, 'Goblet squat', 3, 10, 12.500);
SET @workout_id = LAST_INSERT_ID();

SELECT id, member_id, weight, status, created_at, updated_at
FROM workouts
WHERE id = @workout_id;
```

- Expect the sample workout to show `Pending`, a weight of `12.500`, and both
  timestamps. Wait at least one second, then run
  `UPDATE workouts SET status = 'Completed' WHERE id = @workout_id;`.
  Repeat the query and confirm that `updated_at` advanced and `created_at`
  kept its original value.
- Try inserting a workout with a member ID you have confirmed is absent.
  MySQL should reject it. Attempt to delete only the sample member while its
  workout exists and confirm that MySQL rejects the deletion.
- Try separate inserts with zero sets, zero reps, a negative weight such as
  `-1`, a whitespace-only exercise name, and a status such as `Skipped`.
  Each should fail. Try inserting a member with a whitespace-only name or
  fitness goal and confirm those inserts fail too.
- Keep the MySQL session open and rerun the setup command in a second terminal
  from the repository root. In the original session, repeat the workout query
  and run `SELECT * FROM members WHERE id = @member_id;`. Both sample rows
  should still be present.
