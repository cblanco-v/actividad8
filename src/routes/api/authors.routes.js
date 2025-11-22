import { Router } from 'express';
import { createAuthor, getAuthorById, getAllAuthors, update, deleteAuthor} from '../../controllers/authors.controller.js';
import {checkId} from '../../middlewares/author.middlewares.js'

const router = Router();

router.get('/', getAllAuthors);
router.get('/:authorId',  checkId, getAuthorById);

router.post('/', createAuthor);

router.put('/:authorId', checkId, update)

router.delete('/:authorId', checkId, deleteAuthor);

export default router;
