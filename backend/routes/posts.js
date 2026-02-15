const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

router.get('/', postController.getAllPosts);
router.get('/institution/:institutionId', postController.getPostsByInstitution);
router.get('/:id', postController.getPostById);
router.post('/', postController.createPost);
router.post('/:id/report', postController.reportPost);
router.delete('/:id', postController.deletePost);

module.exports = router;