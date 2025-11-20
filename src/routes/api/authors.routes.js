import { Router } from 'express';
import { createAuthor, getAuthorById, getAllAuthors, update, deleteAuthor} from '../../controllers/authors.controller.js';

const router = Router();

router.get('/', getAllAuthors);
router.get('/:authorId', getAuthorById);

router.post('/', createAuthor);

router.put('/:authorId', update)

router.delete('/:authorId', deleteAuthor);

export default router;
