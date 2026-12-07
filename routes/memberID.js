var express = require('express');
var router = express.Router();

router.get('/:id', (req, res) => {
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