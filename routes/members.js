var express = require('express');
var router = express.Router();
var members = [];

function validateMemberInput({ name, fitnessGoal }) {
  const errors = [];

  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Field "name" is required and must be a non-empty string.');
  }

  if (typeof fitnessGoal !== 'string' || fitnessGoal.trim().length === 0) {
    errors.push('Field "fitnessGoal" is required and must be a non-empty string.');
  }

  return errors;
}

router.post('/add', (req, res) => {
  const { name, fitnessGoal } = req.body ?? {};
  const errors = validateMemberInput({ name, fitnessGoal });

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    });
}
  const newMember = {
      id: crypto.randomUUID(),
      name: name.trim(),
      fitnessGoal: fitnessGoal.trim(),
      createdAt: new Date().toISOString(),
    };
  
    members.push(newMember);
  
    return res.status(201).json({
      success: true,
      message: 'Member registered successfully.',
      data: newMember,
    });
  });

module.exports = router;
