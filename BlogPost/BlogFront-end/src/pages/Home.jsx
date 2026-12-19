import React from 'react'
import { Link } from "react-router-dom"
import PostList from '../components/PostList'

const Home = () => {
    return (
        <div className='relative'>
            <nav className=' absolute top-0 sticky flex p-4 justify-between items-center px-10 bg-indigo-500'>
                <h2 className='font-bold text-white text-shadow-2xs'>BlogApp</h2>
                <Link style={{textDecoration:'none'}} to="/create"><button className='btn btn-warning p-2 rounded-b-4xl text-center bi bi-signpost-fill'> Create Post</button></Link>
            </nav>
            <div className='mx-auto p-4 mt-3 sm:w-[99%]'>
                <PostList />
            </div>
        </div>
    )
}

export default Home
