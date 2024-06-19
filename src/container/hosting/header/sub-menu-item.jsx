import React from 'react'

function SubMenuItem({subMenuClass,img, title, description, subMenuTitleWrapperClass}) {
  return (
    <div className={subMenuClass}>
          <a href="#">
            <img src={img}/>
            <div className={subMenuTitleWrapperClass}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </a>
          </div>
  )
}

export default SubMenuItem