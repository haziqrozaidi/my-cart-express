const { sanitizeInput } = require('../utils/security');

exports.postComment = async (req, res) => {
  try {
    const safeComment = sanitizeInput(req.body.comment);
    // Save the sanitized comment to your database using Sequelize
    // Example: const comment = await Comment.create({ content: safeComment, userId: req.user.id });
    
    res.status(201).json({
      success: true,
      message: 'Comment posted successfully',
      comment: safeComment
    });
  } catch (error) {
    console.error('Error posting comment:', error);
    res.status(500).json({ success: false, message: 'Failed to post comment' });
  }
};
