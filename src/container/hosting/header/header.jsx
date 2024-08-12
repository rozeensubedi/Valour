import React from "react"
import HeaderStyleWrapper from "./header.style"
import {MdOutlineKeyboardArrowDown} from "react-icons/md"
import SubMenu from "./sub-menu"
import NavItem from "../../../common/components/nav-item"
import ButtonWrapper from "../../../common/components/button-wrapper"
import SwipeableTemporaryDrawer from "../../../common/components/drawer.jsx"
import {data} from "../../../common/data/hosting/index.js"
import "./navbar.css"
import {Link} from "gatsby"
import hostingLogo from "../../../common/assets/images/hosting/header/hosting-logo.webp"
import BasicModal from "../../../common/components/login-register-form.jsx"
import LogoImg from "../../../common/assets/images/healthcare/logo/healthcare-logo.webp";
function Header({navItems}) {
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
                                <Link to="/" className="brand-logo" aria-label="Valour Hosting Home">
                                    <img src={hostingLogo} alt="Heathcare Logo" loading="lazy"/>
                                </Link>
                            </div>
                        </div>
                        <nav className="header-section header-section-middle" aria-label="Main Navigation">
                            <ul className="nav-list">
                                {navItems.map(
                                    ({text, link, subMenu = [], subMenuType = ""}, index) => {
                                        return (
                                            <NavItem
                                                key={`headernavItems${index}`}
                                                itemClass="nav-item"
                                                linkClass=""
                                                link={link}
                                                itemName={text}
                                                itemIcon={
                                                    subMenu.length > 0 && <MdOutlineKeyboardArrowDown/>
                                                }
                                            >
                                                {subMenu.length > 0 &&
                                                    subMenuType === "multi-layout" && (
                                                        <SubMenu
                                                            key={`headersubMenu${index}`}
                                                            subMenuList={subMenu}
                                                        />
                                                    )}
                                                {subMenu.length > 0 && subMenuType === "simple" && (
                                                    <ul className="simple-sub-menu">
                                                        {subMenu.map(({title, link}, iddx) => {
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
                            {/* <ButtonWrapper
                wrapperClass="navbar-button-wrapper"
                text="Log In"
              /> */}
                            <BasicModal/>
                            <ButtonWrapper
                                wrapperClass="navbar-button-wrapper"
                                text="Client Area"
                            />
                            <SwipeableTemporaryDrawer>
                                <ul className="drawer-list">
                                    {data.navItems.map((item, index) => {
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
                                                    {item.subMenu && <MdOutlineKeyboardArrowDown/>}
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
