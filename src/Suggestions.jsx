import React, { useEffect, useState } from 'react';
import { data } from 'react-router-dom';

function Suggestions() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch('https://instagraam-com.onrender.com/profile')
      .then(res => res.json())
      .then(data => setProfile(data));

    fetch('https://instagraam-com.onrender.com/suggestions')
      .then(res => res.json())
      .then(data => setSuggestions(data));
  }, []);

  // Helper to chunk suggestions into groups of 2
  const chunkSuggestions = (arr, size) => {
    const chunked = [];
    for (let i = 0; i < arr.length; i += size) {
       
      chunked.push(arr.slice(i, i + size));
      
      
    }
    return chunked;
  };

  const suggestionChunks = chunkSuggestions(suggestions, 2);

  return (
    <div className="position-fixed">
    <div className="container mt-5 ">
      <div className="suggestion w-75 m-auto ">
        {
          profile ?
            <div className="d-flex align-items-center mb-3 ">
              <img className="rounded-circle me-2" width={50} src={profile.profile_pic} alt="" />
              <h5 className="mb-0">{profile.username}</h5>
              <small className="ms-auto text-primary">Switch</small>
            </div> :
            <p>Loading...</p>
        }

        <div className="d-flex justify-content-between align-items-center mb-2">
          <p className="mb-0">Suggestions for you</p>
          <b>See All</b>
        </div>

        {
          suggestions.length > 0 ?
            <div id="suggestionCarousel" className="carousel slide " data-bs-ride="carousel">
              <div className="carousel-inner">
                {
                  suggestionChunks.map((chunk, index) => (
                    <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
                      <div className="d-flex justify-content-around">
                        {
                          chunk.map(suggestion => (
                            <div className="card p-2 m-2" style={{ width: '45%' }} key={suggestion.id}>
                              <div className="d-flex align-items-center mb-2">
                                <img className="rounded-circle me-2" width={40} src={suggestion.profile_pic} alt="" />
                                <h6 className="mb-0">{suggestion.username}</h6>
                              
                              </div>
                                <p className='lighter my-3 ms-2'>Sugestion for you</p>
                              <button className="btn btn-primary w-100">Follow</button>
                            </div>
                          ))
                        }
                      </div>
                    </div>
                  ))
                }
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#suggestionCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next " type="button" data-bs-target="#suggestionCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
              <div className='lighter m-1 p-3'>
                <div>About-Help-proses-Api-Privacy-Tearms-Location-Languages-Meta Verified</div>
                <p className='p-3'>@2025 INSTAGRAM META</p>
              </div>
              
            </div>
            :
            <p>Loading suggestions...</p>
        }
      </div>
    </div>
    </div>
  );
}

export default Suggestions;
