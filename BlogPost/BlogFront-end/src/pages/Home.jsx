import React from 'react'
import { Link } from "react-router-dom"
import PostList from '../components/PostList'

const Home = () => {
    return (
        <div>
            <nav className='flex p-4 justify-between items-center px-10 bg-indigo-500'>
                <h2 className='font-bold text-white text-shadow-2xs'>BlogApp</h2>
                <Link to="/create"><span className='bg-amber-500 p-2 rounded-2xl text-center text-white'>+ Create Post</span></Link>
            </nav>
            <div className='w-[60%] mx-auto bg-pink-400 p-4 mt-5'>
                <PostList />
            </div>
        </div>
    )
}

export default Home
