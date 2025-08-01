
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import ViewStory from './ViewStory.jsx'
import Home from './Sidebarr/Home'
import Search from './Sidebarr/Search.jsx';
import Explore from './Sidebarr/Explore';
import Reels from './Sidebarr/Reels';
import Messages from './Sidebarr/Messages';
import Notification from './Sidebarr/Notification';
import Create from './Sidebarr/Create';
import Profil from './Sidebarr/Profile';
import Threads from './Sidebarr/Threads';
import More from './Sidebarr/More';

const router =createBrowserRouter(
  [
    {
      path:'/',element: <App />
    },
    {path:'/Story/:id/:tot',element:<ViewStory/>},
    
    {path:'/search',element:<Search/>},
    
    {path:'/Explore',element:<Explore/>},
    {path:'/Reels',element:<Reels/>},
    {path:'/Messages',element:<Messages/>},
    {path:'/Notification',element:<Notification/>},
    {path:'/Create',element:<Create/>},
    {path:'/Profil',element:<Profil/>},
    {path:'/Threads',element:<Threads/>},
    {path:'/More',element:<More/>},

  ]
) 

createRoot(document.getElementById('root')).render(
  
    <RouterProvider router={router}/>

)
