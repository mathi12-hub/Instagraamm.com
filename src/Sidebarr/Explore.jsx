import React, { useEffect, useState } from 'react'

function Explore() {

  const[explores,setExplores]=useState([])


  useEffect(()=>{
    fetch('https://instagraam-com.onrender.com/explores')
    .then(data=>data.json())
    .then(data=>setExplores(data))
    .catch(err=>console.log(err))


  },[])

   // Helper to chunk suggestions into groups of 2
  const chunkExplores = (arr, size) => {
    const chunked = [];
    for (let i = 0; i < arr.length; i += size) {
       
      chunked.push(arr.slice(i, i + size));
      
      
    }
    return chunked;
  };  
const exploreChunks = chunkExplores(explores, 4);

  return (
    <div>
      { <div className='search_main d-flex mb-1'>
            <input className='search_in'  placeholder='Ask Meta AI or Search' />
            <div className=' mt-1 my-2 m-2'> <i className="bi bi-search "></i></div>
      </div> }

      {explores.length> 0 ?(
        exploreChunks.map((chunk,index)=>(
          <div className={`${index === 0 ? 'active' : ''}`} key={index}>
            <div className="d-flex justify-content-center">
          {chunk.map((explore)=>(
            <div key={explore.id}>
              <div className='m-1' >
              <img className='img' src={explore.image} alt="" />
              </div>
            </div>
          ))}
          </div>
        </div>
        ))
      ):(<p>Lo</p>)}
    
      
      
    </div>
  )
}

export default Explore