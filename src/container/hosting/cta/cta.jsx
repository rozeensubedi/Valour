import React from "react"
import { CtaStyle } from "./cta.style"
import ctaImg from "../../../common/assets/images/hosting/cta/cta-image.png"
import ctaImgTwo from "../../../common/assets/images/hosting/cta/cta-image-two.png"
import CtaItem from "./cta-item"

function Cta({ ctaItems }) {
  return (
    <CtaStyle>
      <div className="site-section site-cta-section">
        <h2 className="site-title site-title-big text-center">
          We don't compromise with the best <br></br>Hosting Solution
        </h2>
        <div className="cta-section-content">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-6">
                {ctaItems.map(({image, imageAlt, title, content, buttonText}, index) => {
                  return (
                    <CtaItem
                    key={index}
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
                  )
                })}
                <CtaItem
                  itemClass={"cta-section-info"}
                  imageWrapperClass={"cta-image"}
                  image={ctaImg}
                  imageAlt="CTA image"
                  ctaDetailClass="cta-detail"
                  titleClass="site-title site-title-small"
                  title="Days money back guarantee"
                  content="Share processes an data secure lona need to know basis without the
          need."
                  buttonClass="cta-button"
                  buttonText="Know More"
                />
              </div>
              <div className="column column-6">
                <CtaItem
                  itemClass={"cta-section-info"}
                  imageWrapperClass={"cta-image"}
                  image={ctaImgTwo}
                  imageAlt="CTA image"
                  ctaDetailClass="cta-detail"
                  titleClass="site-title site-title-small"
                  title="Build and protect your brand"
                  content=" Share processes an data secure lona need to know basis
                      without the need."
                  buttonClass="cta-button"
                  buttonText="Know More"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </CtaStyle>
  )
}

export default Cta
