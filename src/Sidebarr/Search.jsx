import React, { useEffect, useState } from 'react'

function Scearch() {

  const[searchs,setSearch]=useState([])
  
  
    useEffect(()=>{
      fetch('https://instagraam-com.onrender.com/explores')
      .then(data=>data.json())
      .then(data=>setSearch(data))
      .catch(err=>console.log(err))
  
  
    },[])
  

       // Helper to chunk suggestions into groups of 2
  const chunkSearch = (arr, size) => {
    const chunked = [];
    for (let i = 0; i < arr.length; i += size) {
       
      chunked.push(arr.slice(i, i + size));
    
      
    }
    return chunked;
  };  
const searchChunks = chunkSearch(searchs, 4);
  
  return (
    <div>
      <div className='search_main d-flex'>
            <input className='search_in'  placeholder='Ask Meta AI or Search' />
            <div className='m-1'> <i className="bi bi-search "></i></div>
            
            </div>
 {searchs.length> 0 ?(
        searchChunks.map((chunk,index)=>(
           <div className={`${index === 0 ? 'active' : ''}`} key={index}>
            <div className="d-flex justify-content-center">
          {chunk.map((search_m)=>(
            <div key={search_m.id}>
              <div className='m-1' >
              <img className='img' src={search_m.image} alt="" />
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

export default Scearch