import React from "react"
import HeaderStyleWrapper from "./header.style"
import { MdOutlineKeyboardArrowDown } from "react-icons/md"
import SubMenu from "./sub-menu"
import NavItem from "../../../common/components/nav-item"
import ButtonWrapper from "../../../common/components/button-wrapper"
import { RxHamburgerMenu } from "react-icons/rx"
import SwipeableTemporaryDrawer from "../../../common/components/drawer.jsx"
import { data } from "../../../common/data/hosting/index.js"
import "./navbar.css"

function Header() {
  console.log(data);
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
                <SubMenu />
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
          <div className="column column-3 column-md-3">
            <ButtonWrapper
              wrapperClass="navbar-button-wrapper"
              text="Client Area"
            />
          </div>
        </nav>
        <SwipeableTemporaryDrawer>
          <ul className="drawer-list">
            {data.navItems.map((item, index) => {
              return (
                <div className="">
                  <li key={index}>
                    <a href={item.link}>{item.text}</a>
                    {item.subMenu && <MdOutlineKeyboardArrowDown />}
                  </li>
                  {item.subMenu && (
                    <ul>
                      {item.subMenu.map(subMenuItem => {
                        return (
                          <li className="submenu-item">
                            <img src={subMenuItem.image} />
                            <div className="submenu-content">
                              <p>{subMenuItem.title}</p>
                              <p>{subMenuItem.description}</p>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              )
            })}
          </ul>
        </SwipeableTemporaryDrawer>
      </div>
    </HeaderStyleWrapper>
  )
}

export default Header
