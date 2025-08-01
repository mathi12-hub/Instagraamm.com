import React, { useEffect, useState } from 'react'

function Posts() {

    const[posts,setPosts]= useState([]);

    useEffect(()=>{
        fetch('https://instagraam-com.onrender.com/posts')
        .then((data)=>data.json())
        .then((data=>setPosts(data)))
        .catch(err=> console.log(err))

    },[])


  return (
    <>
    <div className='d-flex justify-content-center'>
        {posts.length>0? (
            <div>
                {posts.map((post)=>(
                    <div className='my-3' key={post.id}>
                        <div className=' db d-flex'>
                            <img className='  rounded-circle mx-2' src={post.user.profile_pic}/>
                            <h5>{post.user.username}_21</h5>
                        </div>
                        <img className='image ' src={post.image}/>
                        <div>
                        <div className='like'>
                            <i className="bi bi-heart"></i>
                            <i className="bi bi-chat-left-dots"></i>
                            <i className="bi bi-send"></i>
                        </div>
                        <div>{post.likes} likes</div>
                        <p>#{post.caption}</p>
                        </div>
                    </div>
                ))}
            </div>
        ):(
            <div>Loading Posts</div>
        )}
    </div>
               <div className='margin '></div>

    </>
  )
}

export default Posts