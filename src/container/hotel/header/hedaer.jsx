import React from 'react'
import HeaderStyle from './header.style'

function Header() {
  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
                <ul>
                    <li>Home</li>
                    <li>Stay</li>
                    <li>Pages</li>
                    <li>News</li>
                </ul>
            </div>
            <div className="section-header header-center-section">
                <h2 className='site-title site-title-big'>
                    Valour Hotel
                </h2>
            </div>
            <div className="section-header header-right-section">

            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header