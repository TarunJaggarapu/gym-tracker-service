const express = require('express');
const router = express.Router();

// POST endpoint for workout entries
router.post('/', (req, res) => {
  const { exerciseName, sets, reps, weight } = req.body || {};

  // Check required fields
  if (
    typeof exerciseName !== 'string' ||
    exerciseName.trim() === '' ||
    sets === undefined ||
    reps === undefined ||
    weight === undefined
  ) {
    return res.status(400).json({
      error: 'Exercise name, sets, reps, and weight are required.'
    });
  }

  // Validate numeric values
  if (
    !Number.isInteger(sets) ||
    sets <= 0 ||
    !Number.isInteger(reps) ||
    reps <= 0 ||
    typeof weight !== 'number' ||
    !Number.isFinite(weight) ||
    weight < 0
  ) {
    return res.status(400).json({
      error: 'Sets and reps must be positive integers, and weight must be a non-negative number.'
    });
  }

  // Return the submitted workout details
  return res.status(201).json({
    exerciseName: exerciseName.trim(),
    sets,
    reps,
    weight
  });
});

module.exports = router;
