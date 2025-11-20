import { Router } from 'express';

import apiPosts from "./api/posts.routes.js";
import apiAuthors from "./api/authors.routes.js";
const router = Router();

router.use('/posts', apiPosts);
router.use('/authors', apiAuthors);

export default router;
