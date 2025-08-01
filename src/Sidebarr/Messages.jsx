import React, { useEffect, useState } from 'react'

function Messages() {

  const[profiles,setProfiles]=useState()
  const[messages,setMessages]=useState([])


  useEffect(()=>{
    fetch('https://instagraam-com.onrender.com/profile')
    .then(data=>data.json())
    .then(data=>setProfiles(data))
    .catch((err)=>console.log(err))

    fetch('https://instagraam-com.onrender.com/suggestions')
    .then(data=>data.json())
    .then(data=>setMessages(data))
    .catch((err)=>console.log(err))
  },[])

  return (
    <div>
      {profiles ?
     ( <div>
          <div className='top_message d-flex '>
                <div className='m_main'><i className="bi bi-arrow-left"></i> </div>
                <h5 className='m_main' id='name'>{profiles.username}</h5>
                <div className='m_main'> <i className="bi bi-pencil-square"></i></div>
            </div>
            <div></div>
            <div className='search_message d-flex'>
            <input className='search_me'  placeholder='Ask Meta AI or Search' />
            <div className='m-1'> <i className="bi bi-search "></i></div>
            
            </div>
            <div className='fixd d-flex'>
              <h5 className='m'>Message</h5>
              <p className=' text-primary'>Request(1)</p>
            
            </div>
            
       </div>
     )
     :(<p>Loading...</p>)
    }



    <div>
      {messages.length > 0 ?(
       messages.map((message)=>(
        <div key={message.id}>
          <div className='mesage_box d-flex '>
            <div className='d-flex'>
            <img className='db_message rounded-circle ' src={message.profile_pic} alt="" />
            
            <h5 className='name_me'>{message.username}</h5>
            
            </div>

            <div className='camera_me'><i className="bi bi-camera"></i></div>
          </div>
          <center>
          <div className='br'></div></center>
        </div>
       ))
      ):(<p>Loading...</p>)}

    </div>
    </div>
  )
}

export default Messages