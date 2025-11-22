import { selectAllPosts, selectPostById, insertPost, updatePost} from '../models/posts.model.js';

export const getAllPosts = async (req, res) => {
  const posts = await selectAllPosts();
  res.json(posts);
};

export const getPostById = async (req, res) => {
 // const {postId} = req.params;
  //const result = await selectPostById(postId);
 // if (!result) return res.status(404).json({message: 'Post not found'});
  res.json(result.post);
};

export const createPost = async (req, res) => {
  const {insertId} = await insertPost(req.body);
  const result = await selectPostById(insertId);
  res.json(result);
};

export const updatePost = async (req, res) => {
  const {postId} = req.params;
  await updatePostModel(postId, req.body);
  const result = await selectPostById(postId);
  res.json(result);
};

export const deletePost = async (req, res) => {
  const {postId} = req.params;
  const result = await selectPostById(postId);
  await deletePostById(postId);
  res.json({message: 'Post deleted', result});
};

export const getPostsByAuthor = async (req, res) => {
  const {authorId} = req.params;
  const posts = await selectPostsByAuthorId(authorId);
  if (posts.length === 0) {
    return res.status(404).json({message: 'No posts found for this author'});
  }
  res.json(posts);
};
