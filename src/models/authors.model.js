import db from  '../../config/db.js';

export const selectAllAuthors = async () =>{    
    const [result] = await db.query('select * from author');
    console.log('MODEL', result);
    return result;   
}

export const insertAuthor = async ({name, email, image}) =>{
    const [result] = await db.query('insert into author (name, email, image) values (?, ?, ?)',
        [name, email, image]
    );
    return result;
}

export const selectAuthorById = async (authorId) => {
   const [result] = await db.query ('select * from author where id_author = ?', [authorId]);
   if(result.lenght === 0) return null;
   return result [0];

}

export const updateAuthor = async (authorId, {name, email, image}) => {
    const [result] = await db.query('update author set name = ?, email = ?, image= ? where id_author = ?', [name, email, image, authorId]);
    return result;
}

export const deleteById = async (authorId) => {
    const [result] = await db.query ('delete from author where id_author=?', [authorId]);
    return result;
}