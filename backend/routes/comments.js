const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comment.controller');
const auth = require('../middleware/auth');
const { validateComment } = require('../middleware/validation');
const { sanitizeBody } = require('../utils/security');

// POST - Create a new comment
router.post(
  '/',
  auth,
  validateComment(),
  sanitizeBody(['comment']),
  commentController.postComment
);

module.exports = router;
