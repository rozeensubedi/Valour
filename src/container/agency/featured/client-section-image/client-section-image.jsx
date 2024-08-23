import React from 'react'
import ClientSectionStyle from './client-section.style'
import {Link} from 'gatsby'

function ClientSectionImage({image, clientNo, text, buttonText}) {
    return (
        <ClientSectionStyle className="column column-4 column-sm-12">
            <div className="featured-right-content">
                <div className="featured-section-image">
                    <img src={image} alt={text} loading="lazy"/>
                </div>
                <div className="featured-section-info">
                    <h3 className="site-title site-title-large">{clientNo}</h3>
                    <span>{text}</span>
                </div>
                <div className="featured-button-area">
                    <Link to="/" className="button button-gradient button-rounded-big">{buttonText}</Link>
                </div>
            </div>
        </ClientSectionStyle>
    )
}

export default ClientSectionImage