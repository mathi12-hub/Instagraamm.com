import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Stories() {
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://instagraam-com.onrender.com/story')
      .then((res) => res.json())
      .then((data) => setStories(data))
      .catch((err) => console.error('Failed to fetch stories:', err));
  }, []);

  return (
    <div className="story d-flex">
      {stories.length > 0 ? (
        stories.map((story) => (
          <nav
            key={story.id}
            onClick={() => navigate(`/story/${story.id}/${stories.length}`)}
            style={{ cursor: 'pointer' }}
          >
            <div className="gradient-border">
              <img
                className="story_dp rounded-circle "style={{ width: '50px' }}
                src={story.user.profile_pic}
                alt={story.user.username}
              />
            </div>
            <h5 className="text-truncate" style={{ width: '40px' }}>
              {story.user.username}
            </h5>
          </nav>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Stories;
