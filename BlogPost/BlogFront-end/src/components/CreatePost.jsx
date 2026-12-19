import React from 'react'
import { useState, useEffect } from 'react';
import { createPost } from '../services/api';
import { useNavigate } from 'react-router-dom';

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  const navigate = useNavigate();
  const handleCreate = async () => {
    try {
      if(title.trim().length==0 || content.trim().length==0 || author.trim().length==0)
      {
        alert("Enter all fields...");
        return;
      }
      await createPost({ title, content, author });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className='bg-amber-50 h-screen'>
      <h1 className='text-4xl text-center font-bold text-red-500 pt-5 '>Create post</h1>
      <div className=' md:w-[50%] mx-auto rounded-2xl  p-3'>
        <input required onChange={(e) => { setTitle(e.target.value) }} placeholder='Enter Title' type="text" value={title} className='form-control mb-3 bg-gray-200 overflow-auto' />
        <textarea required onChange={(e) => { setContent(e.target.value) }} placeholder='Enter Content' name="content" id="content" value={content} className='form-control mb-3 bg-gray-200  w-100 h-52 overflow-auto' style={{ resize: "none" }}></textarea>
        <input required onChange={(e) => { setAuthor(e.target.value) }} placeholder='author Name' type="text" name="author" id="author" value={author} className='form-control mb-3 bg-gray-200' />
        <button onClick={handleCreate} className='btn btn-warning w-100'>Create</button>
      </div>
    </div>
  )
}

export default CreatePost
