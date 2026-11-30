const express = require('express');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const members = [];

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

app.post('/api/members', (req, res) => {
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

app.get('/api/members', (req, res) => {
  return res.status(200).json({
    success: true,
    count: members.length,
    data: members,
  });
});

app.get('/api/members/:id', (req, res) => {
  const member = members.find((m) => m.id === req.params.id);

  if (!member) {
    return res.status(404).json({
      success: false,
      message: `Member with ID "${req.params.id}" not found.`,
    });
  }

  return res.status(200).json({
    success: true,
    data: member,
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload.',
    });
  }
  next(err);
});

app.listen(PORT, () => {
  console.log(`Member Profile API running on http://localhost:${PORT}`);
});
