import React from "react"
import {BannerStyle} from "./banner.style"
import bannerImage from "../../../common/assets/images/hosting/banner/banner-image.webp"
import BannerFeatureItem from "./banner-feature-item/banner-feature-item"
import {Link} from "gatsby"

function Banner({bannerFeatureItems}) {
    return (
        <BannerStyle className="site-section site-banner-section">
            <div className="wrapper">
                <div className="column-row">
                    <div className="column column-6 column-sm-12">
                        <header className="section-header">
                            <span className="sub-title">Fast WordPress Hosting</span>
                            <h2 className="site-title site-title-big">
                                Establish Your Business Presence On The Internet.
                            </h2>
                            <div className="section-subtitle">
                                Experience lightning-fast speeds, unparalleled uptime, and
                                exceptional support with GoHost. Join thousands of satisfied
                                customers today!
                            </div>
                        </header>

                        <div className="banner-button">
                            <Link className="button button-rounded-big" to="/" aria-label="Choose A Plan">Choose A Plan</Link>
                            <Link className="button  button-rounded-big" to="/" aria-label="Get More Power">Get More Power</Link>
                        </div>
                        <div className="banner-featured">
                            {bannerFeatureItems.map(({bannerSpan, bannerTitle}, index) => {
                                return <BannerFeatureItem
                                    key={`bannerFeatures${index}`}
                                    itemClass="banner-featured-one"
                                    bannerSpan={bannerSpan}
                                    bannerTitleClass="site-title site-title-normal"
                                    bannerTitle={bannerTitle}
                                />
                            })}
                        </div>
                    </div>
                    <div className="column column-6 column-sm-12">
                        <img src={bannerImage} alt="Banner"/>
                    </div>
                </div>
            </div>
        </BannerStyle>
    )
}

export default Banner
