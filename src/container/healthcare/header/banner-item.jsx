import React from 'react'

function BannerItem({title, link, buttonText,image, content}) {
  return (
    <div className="slider-content">
                      <div className="column-row">
                        <div className="column column-6">
                          <div className="banner-left-content">
                            <h2 className="site-title site-title-big">
                              {title}
                            </h2>
                            <p>{content}</p>
                            <button>
                              <a href={link}>{buttonText}</a>
                            </button>
                          </div>
                        </div>
                        <div className="column column-6">
                          <div className="banner-right-content">
                            <img src={image} alt="Banner Section Image"></img>
                          </div>
                        </div>
                      </div>
                    </div>
  )
}

export default BannerItem