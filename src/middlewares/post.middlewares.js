import {selectPostById} from '../models/posts.model.js';

export const checkId = async (req, res, next) => {
    const {postId} = req.params;
    if (isNaN(postId)){
        return res.status(400).json ({message: 'ID must be a number'})
    }
    const result = await selectPostById(postId);
    if (!result){
        return res.status (404).json({message: "Post not found"});
    }
    req.post = result;
    next ();
}