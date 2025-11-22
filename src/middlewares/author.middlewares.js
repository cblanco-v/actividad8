import {selectAuthorById} from '../models/authors.model.js';

export const checkId = async (req, res, next) => {
    const {authorId} = req.params;
    if (isNaN(authorId)){
        return res.status(400).json ({message: 'ID must be a number'})
    }
    const result = await selectAuthorById(authorId);
    if (!result){
        return res.status (404).json({message: "Author not found"});
    }
    req.author = result;
    next ();
}