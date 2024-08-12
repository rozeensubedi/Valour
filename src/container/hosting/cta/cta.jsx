import React from "react"
import {CtaStyle} from "./cta.style"
import CtaItem from "./cta-item/cta-item"

function Cta({ctaItems}) {
    return (
        <CtaStyle>
            <div className="site-section site-cta-section">

                <header className="section-header section-header-center">
                    <h2 className="site-title site-title-big">
                        We don't compromise on quality. Get started today!
                    </h2>
                    <div className="section-subtitle">
                        Experience top-tier service without sacrificing quality. Choose us for unmatched reliability,
                        support, and performance. Start building your online presence now!
                    </div>
                </header>

                <div className="cta-section-content">
                    <div className="wrapper">
                        <div className="column-row">
                            {ctaItems.map(
                                ({image, imageAlt, title, content, buttonText}, index) => {
                                    return (
                                        <div className="column column-6 column-xs-12 mb-30" key={`cta${index}`}>
                                            <CtaItem
                                                key={`cta${index}`}
                                                itemClass={"cta-section-info"}
                                                imageWrapperClass={"cta-image"}
                                                image={image}
                                                imageAlt={imageAlt}
                                                ctaDetailClass="cta-detail"
                                                titleClass="site-title site-title-small"
                                                title={title}
                                                content={content}
                                                buttonClass="cta-button"
                                                buttonText={buttonText}
                                            />
                                        </div>
                                    )
                                }
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </CtaStyle>
    )
}

export default Cta
