const router = require('express').Router();
const posts = require('../controllers/postController');

router.get('/', posts.list);
router.post('/', posts.create);
router.get('/:id/edit', posts.edit);
router.put('/:id', posts.update);
router.delete('/:id', posts.remove);

module.exports = router;
