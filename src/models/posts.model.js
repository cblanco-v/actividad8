import db from  '../../config/db.js';

export const selectAllPosts = async () =>{
    const [result] = await db.query('select p.*, a.id_author, a.name, a.email, a.image from post p join author a on p.author_id_author = a.id_author');
    return result;
}

export const insertPost = async ({title, description,creation_date, category, author_id_author }) =>{
    const [result] = await db.query('insert into post (title, description,creation_date, category, author_id_author) values (?, ?, ?, ?, ?)',
        [title, description, creation_date, category, author_id_author]
    );
    return result;
}

export const selectPostById = async (postId) => {
   const [result] = await db.query('select p.*, a.id_author, a.name, a.email, a.image from post p join author a ON p.author_id_author = a.id_author where p.id_post = ?', [postId]
   );
   if(result.length === 0) return null;
   return result[0];
}

export const updatePostModel = async (postId, { author_id_author, title, description, category }) => {
    const [result] = await db.query('update post set author_id_author = ?, title = ?, description = ?, category = ? where id_post = ?',
        [author_id_author, title, description, category, postId]
    );
    return result;
}

export const deletePostById = async (postId) => {
    const [result] = await db.query ('delete from post where id_post=?', [postId]);
    return result;
}

export const selectPostsByAuthorId = async (authorId) => {
    const [result] = await db.query('select p.*, a.id_author, a.name, a.email, a.image from post p join author a on p.author_id_author = a.id_author where p.author_id_author = ?',
        [authorId]
    );
    return result;
}
