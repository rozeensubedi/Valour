import { Link } from 'gatsby'
import React from 'react'

function SubMenuItem({subMenuClass,img, title, description, subMenuTitleWrapperClass, link}) {
  return (
    <div className={subMenuClass}>
          <Link to={link}>
            <img src={img} alt={title} className="sub-menu-image" loading="lazy"/>
            <div className={subMenuTitleWrapperClass}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </Link>
          </div>
  )
}

export default SubMenuItem