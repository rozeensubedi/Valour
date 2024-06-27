import React from 'react'
import LatestBlogStyle from './latest-post.style'

function LatestBlog() {
  return (
    <LatestBlogStyle>
      <div className="site-section site-blog-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-12">
              <header className='text-center'>
                <span className="sub-title"> UPDATE NEWS AND BLOGS</span>
                <h2 className="site-title site-title-big">
                  Recent Articles And News
                </h2>
              </header>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12">
                <div className="blog-section-content">
                    <div className="blog-content-image">

                    </div>
                    <div className="blog-content-detail">
                        
                    </div>
                </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12"></div>
            <div className="column column-4 column-sm-6 column-xs-12"></div>
          </div>
        </div>
      </div>
    </LatestBlogStyle>
  )
}

export default LatestBlog