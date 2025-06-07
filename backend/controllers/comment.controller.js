const { sanitizeInput } = require('../utils/security');

exports.postComment = (req, res) => {
  const safeComment = sanitizeInput(req.body.comment);
  // Save the sanitized comment to your database
  // ...
  
  res.status(201).json({
    success: true,
    message: 'Comment posted successfully',
    comment: safeComment
  });
};
