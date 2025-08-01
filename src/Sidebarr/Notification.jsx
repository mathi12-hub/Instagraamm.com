import React, { useEffect, useState } from 'react'

function Notification() {

   const[noprofile,setNoprofile]=useState()
    const[notifications,setNotifications]=useState([])
  
  
    useEffect(()=>{
      fetch('https://instagraam-com.onrender.com/profile')
      .then(data=>data.json())
      .then(data=>setNoprofile(data))
      .catch((err)=>console.log(err))
  
      fetch('https://instagraam-com.onrender.com/suggestions')
      .then(data=>data.json())
      .then(data=>setNotifications(data))
      .catch((err)=>console.log(err))
    },[])
  return (
    <div>

       {noprofile ?
     ( <div>
          <div className='top_message d-flex '>
                <div className='m_main'><i className="bi bi-arrow-left"></i> </div>
                <h5 className='m_main' id='name'>{noprofile.username}</h5>
                <div className='m_main'> <i className="bi bi-pencil-square"></i></div>
            </div>
            <div></div>
            <div className='search_message d-flex'>
            <input className='search_me'  placeholder='Ask Meta AI or Search' />
            <div className='m-1'> <i className="bi bi-search "></i></div>
            
            </div>
            
            
       </div>
     )
     :(<p>Loading...</p>)
    }



    <div>
      {notifications.length > 0 ?(
       notifications.map((notification)=>(
        <div key={notification.id}>
          <div className='mesage_box d-flex '>
            <div className='d-flex'>
            <img className='db_message rounded-circle ' src={notification.profile_pic} alt="" />
             <h5 className='name_not'>{notification.username}  <span className='span'>mention you in a comment:@{notification.username_1} Hi! Checkyour DMs ; we,ve sent everything</span> </h5>
             
            <div className=''>
           
            <p></p>
            </div>
            
            </div>

            
          </div>
          
        </div>
       ))
      ):(<p>Loading...</p>)}

    </div>
  
    </div>
  )
}

export default Notification