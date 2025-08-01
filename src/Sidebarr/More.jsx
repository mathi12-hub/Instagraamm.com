import React from 'react'



function More() {

 const more_op =[
    {
      id:1,
    head:"How you use instagram",
    icons:<i className="bi bi-bookmark"></i>,
    contant:"Saved",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:2,
    head:"",
    icons:<i className="bi bi-clock-history"></i>,
    contant:"Archive",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:3,
    head:"",
    icons:<i className="bi bi-activity"></i>,
    contant:"Your activity",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:4,

    head:"",
    icons:<i className="bi bi-bell"></i>,
    contant:"Notification",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:5,
    head:"",
    icons:<i className="bi bi-clock-history"></i>,
    contant:"Time management",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    
  ]


  const add =[
    {
      id:1,
    head:"Who can see yur content",
    icons:<i className="bi bi-bookmark"></i>,
    contant:"Account privacy",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:2,
    head:"",
    icons:<i className="bi bi-clock-history"></i>,
    contant:"Close Friends",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:3,
    head:"",
    icons:<i className="bi bi-activity"></i>,
    contant:"Crossposting",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:4,

    head:"",
    icons:<i className="bi bi-bell"></i>,
    contant:"Blocked",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:5,
    head:"",
    icons:<i className="bi bi-clock-history"></i>,
    contant:"Hide story and live",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    
  ]

  const set =[
    {
      id:1,
    head:"How other can interact with you",
    icons:<i className="bi bi-bookmark"></i>,
    contant:"Message and story replies",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:2,
    head:"",
    icons:<i className="bi bi-clock-history"></i>,
    contant:"Tags and mention",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:3,
    head:"",
    icons:<i className="bi bi-activity"></i>,
    contant:"Your Comments",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:4,

    head:"",
    icons:<i className="bi bi-bell"></i>,
    contant:"Sharing and reuse",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:5,
    head:"",
    icons:<i className="bi bi-clock-history"></i>,
    contant:"Avatar interactions",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
   {
      id:6,
    head:"",
    icons:<i className="bi bi-activity"></i>,
    contant:"Restricted",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:7,

    head:"",
    icons:<i className="bi bi-bell"></i>,
    contant:" Limit interactins",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    {
      id:8,
    head:"",
    icons:<i className="bi bi-clock-history"></i>,
    contant:"Hidden Words",
    icon_2:<i className="bi bi-arrow-bar-right"></i>

   },
    
    
  ]
  return (
    




    <div>


          { <div className='search_main d-flex mb-1'>
                <input className='search_in'  placeholder='Ask Meta AI or Search' />
                <div className=' mt-1 my-2 m-2'> <i className="bi bi-search "></i></div>
              </div> }
      
          <div className=' not d-flex'>
            <p>Your account</p>
            <div className='arrow_more' ><i className="bi bi-meta"></i></div>
          </div>
      <div >

              {more_op.length > 0 ?
              more_op.map((mores)=>(
              <div key={mores.id}>
                  <p className='not '>{mores.head}</p>
                <div className='' >
                <div className="not d-flex">
                                <div className='d-flex'>
                                    <div  className='me-3'>{mores.icons}</div>
                                    <h5>{mores.contant}</h5>
                                </div>
                                <p className='arrow_more'>{mores.icon_2}</p>
                          </div>
              
                </div>
                </div>
              ))

              :<p>Lo</p>}
              </div>
                        <center>
                          <div className='br'></div>
                        </center>
                

                    {add.length > 0 ?
              add.map((add)=>(
              <div key={add.id}>
                  <p className='not '>{add.head}</p>
                <div className='' >
                <div className="not d-flex">
                                <div className='d-flex'>
                                    <div  className='me-3'>{add.icons}</div>
                                    <h5>{add.contant}</h5>
                                </div>
                                <p className='arrow_more'><i className="bi bi-arrow-bar-right"></i></p>
                          </div>
              
                </div>
                </div>
              ))

                :<p>Lo</p>}
                
                        <center>
                          <div className='br'></div>
                        </center>



           {set.length > 0 ?
              set.map((set)=>(
              <div key={set.id}>
                  <p className='not '>{set.head}</p>
                <div className='' >
                <div className="not d-flex">
                                <div className='d-flex'>
                                    <div  className='me-3'>{set.icons}</div>
                                    <h5>{set.contant}</h5>
                                </div>
                                <p className='arrow_more'><i className="bi bi-arrow-bar-right"></i></p>
                          </div>
              
                </div>
                </div>
              ))

                :<p>Lo</p>}
                
                        <center>
                          <div className='br'></div>
                        </center>



                      <div className='logout'>
                        <p className='text-primary'>Add account</p>
                        <p className='text-danger'>Log out</p>
                        <p className='text-danger'>Log ut all accounc</p>
                      </div>


           

  </div>
        
  )
}

export default More