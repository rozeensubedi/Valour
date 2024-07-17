import React from "react"
import SubMenuItem from "./sub-menu-item"

function SubMenu({ subMenuList }) {
  return (
    <div className="sub-menu">
      <div className="sub-menu-wrapper">
        <div className="column-row">
          {subMenuList.length > 0 && subMenuList.map(({image, title, description, link}, index) => {
            return (
              <div className="column column-6" key={`subMenuList${index}`}>
                <SubMenuItem
                key={`subMenuList${index}`}
                  subMenuClass="sub-menu-item"
                  subMenuTitleWrapperClass="sub-menu-title-wrapper"
                  img={image}
                  title={title}
                  description={description}
                  link={link}
                />
              </div>
            )
          })}
       
        </div>
      </div>
    </div>
  )
}

export default SubMenu
