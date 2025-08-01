import React, { useEffect, useState } from 'react'

function Reels() {


  const[reels,setreels]=useState([])
  

  useEffect(()=>{
    fetch('https://instagraam-com.onrender.com/reels')
    .then(data=>data.json())
    .then(data=>setreels(data))
    .catch(err=>console.log(err))
  },[])

  return (
    <>
    <div>
      {reels.length >0 ?(
        <div>
          <div className=' camera d-flex   '>
                    <h5 >Reels</h5>
                    <div className='video'><i className="bi bi-camera-reels"></i></div>
                  </div>
          {reels.map((reel)=>(
            
            <div key={reel.id}>
              <div className='reel_video   '>
                
                  
                <div className='d-flex justify-content-center '>
                    <img className='vh align-items-center' src={reel.image} alt="img" />
                
                    <div className='reel_icon flex-column p-2  '>
                        <div>
                          <div className=''><i className="bi bi-plus-circle"></i></div>
                        </div>
                      <div>
                      <div className='my_5'><i className="bi bi-heart"></i></div>
                      <div className='my_5'><i className="bi bi-chat"></i></div>
                      <div className='my_5'><i className="bi bi-send"></i></div>
                      <div className='my_5 '><i className="bi bi-three-dots-vertical"></i></div>
                      </div>
                    </div>
                    
                </div>
              </div>
              <div className='caption'>
              <div className="d-flex ">
                      <img className='db rounded-circle' src={reel.user.profile_pic} alt="img" />
                      <h5 className='name_reel'>{reel.user.username}</h5>
                      
                    </div>
                    <p className='lighter'>#{reel.caption}</p>
              </div>
            </div>
          ))}
        </div>)
              :(<p>Loading...</p>  )
      }
    </div>
    </>
  )
  
}

export default Reels