import React, { useEffect, useState } from 'react'

function Profile() {


  const[profile,Setprofile]=useState(null)

  useEffect(()=>{
    fetch('https://instagraam-com.onrender.com/profile')
    .then(data=>data.json())
    .then(data=>Setprofile(data))
    .catch(err=>console.log(err)
    )
  },[])

  return (
    <div>
      {profile ?
      <div >
        <div>
        <img className=' rounded-circle' src={profile.profile_pic} alt="" />
        <h5>{profile.username}</h5>
        </div>
        <div>
          
        </div>
        <div>
          <button>Edit profile</button>
          <button>Share profile</button>
          <div></div>
        </div>
      </div>
      
      
      :<p>Loadind..</p>}
    </div>
  )
}

export default Profile