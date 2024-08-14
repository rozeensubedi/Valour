import React from "react"
import Header from "../header/header"
import PageBannerStyle from "./pageBanner.style"
import {Link} from "gatsby"

function PageBanner({semiTitle, title, content, buttonText, image, imageAlt, navItems}) {
    return (
        <PageBannerStyle>
            <div className="page-banner-layout">
                <div className="site-section page-banner-content">
                    <Header navItems={navItems}/>
                    <div className="site-page-banner">
                        <div className="wrapper">
                            <div className="column-row">
                                <div className="column column-6 column-sm-6 column-xs-12">
                                    <header className="section-header">
                                        <span className="banner-sub-title">{semiTitle}</span>
                                        <h1 className="site-title site-title-big">{title}</h1>
                                        <div className="section-subtitle">{content}</div>
                                    </header>
                                    <Link className="button button-rounded-big" to="/">{buttonText}</Link>
                                </div>
                                <div className="column column-6 column-sm-6">
                                    <div className="page-banner-image">
                                        <img src={image} alt={imageAlt}></img>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageBannerStyle>
    )
}

export default PageBanner
