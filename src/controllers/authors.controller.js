import { selectAllAuthors, selectAuthorById, insertAuthor, updateAuthor, deleteById } from  '../models/authors.model.js';

export const getAllAuthors = async (req, res) => {
    const authors = await selectAllAuthors();
    console.log('CONTROLLER ', authors);
    res.json(authors);
  }

export const getAuthorById = async (req, res) =>{
  res.json(req.author);
};

export const createAuthor = async(req, res)=>{
  const {insertId} = await insertAuthor (req.body);
  const result = await selectAuthorById(insertId);
  res.json (result);
};

export const update = async (req, res) =>{
  const {authorId} = req.params;
  await updateAuthor(authorId, req.body);
  const result = await selectAuthorById(authorId);
  res.json(result);
}

export const deleteAuthor = async (req, res) =>{
  const {authorId} = req.params;
  const result = await selectAuthorById(authorId);
  await deleteById (authorId);
  res.json({message: 'Author deleted', result});
}



