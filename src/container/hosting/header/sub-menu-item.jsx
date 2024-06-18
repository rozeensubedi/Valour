import React from 'react'

function SubMenuItem({img, title, description}) {
  return (
    <div className="sub-menu-item">
          <a href="#">
            <img src={img}/>
            <div className="sub-menu-title-wrapper">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </a>
          </div>
  )
}

export default SubMenuItem