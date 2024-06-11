import React from "react"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import Logo from "../../../common/assets/images/agency/icon/logo.png"
import './navbar.css';

function Navbar() {
  return (
    <div className="header-area bottom-header-area">
      <a href="#" className="navbar-brand">
        <img src={Logo} />
      </a>
      <div className="navbar-list-and-button">
        <ul>
          <li>
            <a className="nav-item" href="#">
              Home
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Movement
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              About
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Projects
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Volunteer
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Testimonials
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              News
            </a>
          </li>
        </ul>
        <button>Contact Us</button>
      </div>

      <SwipeableTemporaryDrawer>
        <ul className="drawer-list">
          <li>
            <a className="nav-item" href="#">
              Home
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Movement
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              About
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Projects
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Volunteer
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              Testimonials
            </a>
          </li>
          <li>
            <a className="nav-item" href="#">
              News
            </a>
          </li>
        </ul>
      </SwipeableTemporaryDrawer>
    </div>
  )
}

export default Navbar
