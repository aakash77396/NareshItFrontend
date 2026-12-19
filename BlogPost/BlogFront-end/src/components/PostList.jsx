
import React, { useState, useEffect } from 'react';
import { deletePost, getPosts } from '../services/api';
import { Link } from 'react-router-dom';

function PostList() {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPost = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getPosts();
      setPosts(res.data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {

    if (!window.confirm("Are you sure you want to delete?"))
      return;

    try {
      await deletePost(id);

      setPosts((pre) => pre.filter((p) => p.id !== id));

    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadPost();
  }, []);

  if (loading) return <p>Post loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      {[...posts].reverse().map((post) => (
        <div key={post.id} className='bg-amber-50 shadow m-4 p-4 rounded-2xl'>

          <h2 className='mt-2 mb-2 font-bold text-2xl'>{post.title}</h2>
          <p className='mb-2'>{post.content}</p>
          <p className='mb-2 text-gray-500'>By {post.author}</p>

          <div className='flex justify-between'>
            <Link className='btn btn-warning rounded' to={`/edit/${post.id}`}>Edit <span className='bi bi-pencil-fill'></span></Link>

            <button className='block btn btn-danger  rounded cursor-pointer' onClick={() => handleDelete(post.id)}>
              Delete <span className='bi bi-file-x-fill text-white'></span>
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}

export default PostList;
