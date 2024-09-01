import React from "react"
import HeaderStyleWrapper from "./header.style"
import { MdOutlineKeyboardArrowDown } from "react-icons/md"
import SubMenu from "./sub-menu"
import NavItem from "../../../common/components/nav-item"
import SwipeableTemporaryDrawer from "../../../common/components/drawer.jsx"
import { data } from "../../../common/data/hosting/index.js"
import "./navbar.css"
import { graphql, Link, useStaticQuery } from "gatsby"
import hostingLogo from "../../../common/assets/images/hosting/header/hosting-logo.webp"
import BasicModal from "../../../common/components/login-register-form/login-register-form.jsx"
import Button from "../../../common/components/button.jsx"
import { svgImages } from "../../../common/data/hosting-data/svg-images.js"

function Header( ) {
  const data = useStaticQuery(graphql`
    query hostingHeader {
      allHostingJson {
        edges {
          node {
            hostingNavItems {
              link
              subMenu {
                description
                link
                title
                imageVariable
              }
              subMenuType
              text
            }
          }
        }
      }
    }
  `)

  const { hostingNavItems } = data.allHostingJson.edges[0].node

  const changeSubMenuSetting = div => {
    div.nextElementSibling.classList.toggle("submenu-show")
  }
  return (
    <HeaderStyleWrapper>
      <div className="site-header site-header-section">
        <div className="wrapper">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <div className="header-branding">
                <Link
                  to="/"
                  className="brand-logo"
                  aria-label="Valour Hosting Home"
                >
                  <img src={hostingLogo} alt="Heathcare Logo" loading="lazy" />
                </Link>
              </div>
            </div>
            <nav
              className="header-section header-section-middle"
              aria-label="Main Navigation"
            >
              <ul className="nav-list">
                {hostingNavItems &&
                  hostingNavItems.map(
                    ({ text, link, subMenu = [], subMenuType = "" }, index) => {
                      if (subMenu == null) {
                        subMenu = []
                      } else {
                        subMenu.forEach((subMenuItem, index) => {
                          subMenuItem.image =
                            svgImages[subMenuItem.imageVariable]
                        })
                      }
                      return (
                        <NavItem
                          key={`headernavItems${index}`}
                          itemClass="nav-item"
                          linkClass=""
                          link={link}
                          itemName={text}
                          itemIcon={
                            subMenu &&
                            subMenu.length > 0 && <MdOutlineKeyboardArrowDown />
                          }
                        >
                          {subMenu &&
                            subMenu.length > 0 &&
                            subMenuType === "multi-layout" && (
                              <SubMenu
                                key={`headersubMenu${index}`}
                                subMenuList={subMenu}
                              />
                            )}
                          {subMenu.length > 0 && subMenuType === "simple" && (
                            <ul className="simple-sub-menu">
                              {subMenu &&
                                subMenu.map(({ title, link }, iddx) => {
                                  return (
                                    <li key={`simpleSubMenu-${iddx}`}>
                                      <Link to={link}>{title}</Link>
                                    </li>
                                  )
                                })}
                            </ul>
                          )}
                        </NavItem>
                      )
                    }
                  )}
              </ul>
            </nav>
            <div className="header-section header-section-right">
              <BasicModal
                buttonClass={
                  "button-outline button-big button-rounded-big hide-on-mobile"
                }
              />
              <Button
                classList="button button-outline button-big button-rounded-big hide-on-mobile"
                text="Client Area"
                link={"/"}
              />
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {hostingNavItems &&
                    hostingNavItems.map((item, index) => {
                      return (
                        <div key={`swipeableNavItem${index}`} className="">
                          <li
                            onKeyDown={e => {
                              changeSubMenuSetting(e.currentTarget)
                            }}
                            onClick={e => {
                              changeSubMenuSetting(e.currentTarget)
                            }}
                            className="sub-nav-item"
                          >
                            <a href={item.link}>{item.text}</a>
                            {item.subMenu && <MdOutlineKeyboardArrowDown />}
                          </li>
                          {item.subMenu && (
                            <ul className="submenu-list">
                              {item.subMenu.map((subMenuItem, index) => {
                                return (
                                  <li key={`itemSubMenu${index}`}>
                                    <Link
                                      to={subMenuItem.link}
                                      className="submenu-item"
                                    >
                                      <img
                                        src={subMenuItem.image}
                                        alt={subMenuItem.title}
                                        loading="lazy"
                                      />
                                      <div className="submenu-content">
                                        <p>{subMenuItem.title}</p>
                                      </div>
                                    </Link>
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
          </div>
        </div>
      </div>
    </HeaderStyleWrapper>
  )
}
export default Header
