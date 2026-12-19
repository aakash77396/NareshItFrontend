import axios from "axios"

const API = "http://localhost:8080/api/posts";

export const getPosts = ()=>{
   return axios.get(API);
}

export const getPost = (id)=>{
    return axios.get(`${API}/${id}`);
}

export const createPost = (data)=>{
    return axios.post(API,data);
}

export const deletePost = (id)=>{
    return axios.delete(`${API}/${id}`);
}

export const editPost = (id,data)=>{
    return axios.put(`${API}/${id}`,data);
}