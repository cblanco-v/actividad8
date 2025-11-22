import { Router } from 'express';
import { getAllPosts, getPostById, createPost, updatePost, deletePost, getPostsByAuthor } from '../../controllers/posts.controller.js';
import { checkId } from '../../middlewares/post.middlewares.js';
import { checkId as checkIdAuthor } from '../../middlewares/author.middlewares.js';


const router = Router();

router.get('/', getAllPosts);
router.get('/author/:authorId', checkIdAuthor, getPostsByAuthor);
router.get('/:postId', checkId, getPostById);

router.post('/', createPost);

router.put('/:postId', checkId, updatePost);

router.delete('/:postId', checkId, deletePost);

export default router;
