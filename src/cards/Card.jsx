import React from 'react'

const Card = (props) => {
  
    
  return (
    <div>
       <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>save</button>
       </div>
        <div className="center">
          <h3>{props.companyname} <span>{props.time}</span></h3>
          <h2>{props.titles}</h2>
          <div>
         
            <h4>{props.tags}</h4>
          </div>
      </div>
        <div className="bottom">
          <div>
            <h3>{props.mycity}</h3>
              </div>
              <button>Apply now</button>
        </div>
      </div>
    </div>
  )
}

export default Card
