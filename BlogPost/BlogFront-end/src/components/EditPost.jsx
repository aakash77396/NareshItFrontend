import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import {getPost,editPost} from '../services/api'
import { useEffect } from 'react';

function EditPost() {
  const [title,setTitle] = useState("");
  const [content,setContent] = useState("");
  const [author,setAuthor] = useState("");

  const param = useParams();
  const id = param.id;
  
  const loadPost = async()=>{
      const post = await getPost(id);
      console.log(post.data);
      setTitle(post.data.title);
      setContent(post.data.content);
      setAuthor(post.data.author);
  }

  useEffect(()=>{
    loadPost();
  },[])

  const navigate = useNavigate();
  const handleUpdate = async()=>{
    try{
      await editPost(id,{title,content,author});
      navigate("/");
    }catch (err) {
        console.log(err);
    }
  }

  return (
    <div className='bg-amber-50 h-screen'>
      <h1 className='text-4xl text-center font-bold pt-5'>Edit post</h1>
      <div className='md:w-[50%] mx-auto p-3'>
        <input onChange={(e)=>{setTitle(e.target.value)}} type="text" value={title} className='form-control mb-3 bg-gray-200 overflow-auto'/>
        <textarea onChange={(e)=>{setContent(e.target.value)}} name="content" id="content" value={content} className='form-control mb-3 bg-gray-200  w-100 h-52 overflow-auto' style={{resize:"none"}}></textarea>
        <input onChange={(e)=>{setAuthor(e.target.value)}} type="text" name="author" id="author" value={author} className='form-control mb-3 bg-gray-200' />
        <button onClick={handleUpdate} className='btn btn-warning w-100'>Update</button>
      </div>
    </div>
  )
}

export default EditPost
