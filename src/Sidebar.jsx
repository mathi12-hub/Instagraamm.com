import React from 'react';
import logo from './assets/Instagram-Logo-2010-2013.png'; 
import { useNavigate } from 'react-router-dom';


function Sidebar() {

  const navigate=useNavigate()

  return (
    <div className="m-4">
      <div className="d-flex flex-column gap-4 position-fixed" style={{ height: '95vh', justifyContent: 'space-between' }}>
        <div className="d-flex flex-column gap-4">
          <img className="logo-text" src={logo} alt="Instagram Logo" />
          
          <div className='hover_r' onClick={()=>{navigate("/")}} ><i className="bi bi-house-door " ></i> Home</div>
          <div className='hover_r' onClick={()=>{navigate("/search")}}><i className="bi bi-search" ></i> Search</div>
          
          <div className='hover_r' onClick={()=>{navigate("/reels")}} ><i className="bi bi-play-btn"></i> Reels </div>
          <div className='hover_r' onClick={()=>{navigate("/Messages")}} ><i className="bi bi-chat-left-dots"></i> Messages</div>
          <div className='hover_r' onClick={()=>{navigate("/Notification")}}><i className="bi bi-heart"></i> Notification</div>
          <div className='hover_r' onClick={()=>{navigate("/Explore")}} ><i className="bi bi-compass"></i> Explore</div>
          <div className='hover_r' onClick={()=>{navigate("/Create")}} ><i className="bi bi-plus-square"></i> Create</div>
          <div className='hover_r' onClick={()=>{navigate("/Profil")}} ><i className="bi bi-person-circle"></i> Profile</div>
        </div>

        <div className="d-flex flex-column gap-4">
          <div className='hover_r' onClick={()=>{navigate("/Threads")}} ><i className="bi bi-threads"></i> Threads</div>
          <div className='hover_r' onClick={()=>{navigate("/More")}} ><i className="bi bi-list"></i>More</div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
