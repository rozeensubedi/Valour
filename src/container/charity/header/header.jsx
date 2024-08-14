import React from 'react'
import HeaderStyle from './header.style'

function Header() {
  return (
    <HeaderStyle>
      <div className="site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
              <h2 className='site-title site-title-big'>Charity</h2>
            </div>
            <div className="section-header header-center-section">
              <ul>
                <li>
                  <a href="">Home</a>
                </li>
                <li>
                  <a href="">Causes</a>
                </li>
                <li>
                  <a href="">About us</a>
                </li>
                <li>
                  <a href="">Blog</a>
                </li>
                <li>
                  <a href="">Team</a>
                </li>
                <li>
                  <a href="">FAQ</a>
                </li>
              </ul>
            </div>
            <div className="section-header header-right-section">
              <a className="site-button" href="">
                Donate now
              </a>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header