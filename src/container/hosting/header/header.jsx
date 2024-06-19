import React from "react"
import HeaderStyleWrapper from "./header.style"
import { MdOutlineKeyboardArrowDown } from "react-icons/md"
import SubMenu from "./sub-menu"
import NavItem from "../../../common/components/nav-item"
import ButtonWrapper from "../../../common/components/button-wrapper"

function Header() {
  return (
    <HeaderStyleWrapper>
      <div className="wrapper">
        <nav className="column-row navbar-inner">
          <h2 className="column column-3">Hostie</h2>
          <div className="column column-6">
            <ul className="nav-list">
              <NavItem
                itemClass="nav-item"
                linkClass=""
                link="#"
                itemName="Home"
                itemIcon={<MdOutlineKeyboardArrowDown />}
              />
              <NavItem
                itemClass="nav-item"
                linkClass=""
                link="#"
                itemName="Pages"
                itemIcon={<MdOutlineKeyboardArrowDown />}
              />
              <NavItem
                itemClass="nav-item"
                linkClass=""
                link="#"
                itemName="Hosting"
                itemIcon={<MdOutlineKeyboardArrowDown />}
              >
                <SubMenu/>
              </NavItem>
             
              <NavItem
                itemClass="nav-item"
                linkClass=""
                link="#"
                itemName="Domain"
                itemIcon={<MdOutlineKeyboardArrowDown />}
              />
              <NavItem
                itemClass="nav-item"
                linkClass=""
                link="#"
                itemName="Help Center"
                itemIcon={<MdOutlineKeyboardArrowDown />}
              />
            </ul>
          </div>
          <div className="column column-3">
            <ButtonWrapper
            wrapperClass='navbar-button-wrapper'
            text="Client Area"
            />
           
          </div>
        </nav>
      </div>
    </HeaderStyleWrapper>
  )
}

export default Header
