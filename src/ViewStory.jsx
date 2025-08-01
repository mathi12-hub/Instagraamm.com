import React, { useEffect, useState } from 'react'
import { useParams , Link, useNavigate, } from 'react-router-dom'

function ViewStory() {


    const {id ,tot} = useParams();

    const [story,setStory] = useState(null)
    const navigate = useNavigate()


    useEffect(()=>{
        fetch(`http://localhost:3000/story/${id}`)
        .then(data=>data.json())
        .then(data=>setStory(data))
        .catch(err=>console.log(err))
    },[id]
    )

    if(  id<=0 || {tot}<id){
      navigate('/')
    }
  return (
    <div>
  
        {story ? <div className='d-flex justify-content-center align-items-center'>
          <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`} className='arrow '><i className="bi bi-arrow-left-circle"></i></Link>
          <img className="show vh-100 p-5" src={story.image} alt="img" />
           <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`} className='arrow '><i className="bi bi-arrow-right-circle "></i></Link>
        </div>
        :<p>Loading...</p>}
    </div>
  )
}

export default ViewStory