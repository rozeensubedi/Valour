import React from 'react'
import ClientSectionStyle from './client-section.style'
import { Link } from 'gatsby'

function ClientSectionImage({image, clientNo, text, buttonText}) {
  return (
    <ClientSectionStyle className="column column-4 column-md-6 column-sm-12 column-xs-12">
                <div className="featured-right-content">
                  <div className="client-section-image">
                    <img src={image} alt={text} loading="lazy"/>
                  </div>
                  <div className="client-info">
                    <h3 className="site-title site-title-big">{clientNo}</h3>
                    <span>{text}</span>
                  </div>
                  <div className="featured-button-area">
                    <div className="featured-button">
                      <Link to="/" className="button">{buttonText}</Link>
                    </div>
                  </div>
                </div>
              </ClientSectionStyle>
  )
}

export default ClientSectionImage