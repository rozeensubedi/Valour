import React from "react"
import { CtaStyle } from "./cta.style"
import CtaItem from "./cta-item/cta-item"
function Cta({ ctaItems }) {
  return (
    <CtaStyle className="site-section site-cta-section">
      <header className="section-header section-header-center">
        <h2 className="site-title site-title-big">
          Quality is our top priority. Get started today!
        </h2>
        <div className="section-subtitle">
          Enjoy premium service without any compromises. Choose us for
          unparalleled reliability, dedicated support, and exceptional
          performance. Start building your online presence now!
        </div>
      </header>
      <div className="cta-section-content">
        <div className="wrapper-small">
          <div className="column-row">
            {ctaItems && ctaItems.map(
              ({ image, imageAlt, title, content, buttonText }, index) => {
                return (
                  <div
                    className="column column-6 column-xs-12 mb-sm-20"
                    key={`cta${index}`}
                  >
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
    </CtaStyle>
  )
}
export default Cta
