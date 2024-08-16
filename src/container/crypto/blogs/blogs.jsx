import React from "react"
import BlogStyle from "./blogs.style.js"
import BlogItem from "./blog-item/blog-item.jsx"

function Blogs({ blogItems }) {
  return (
    <BlogStyle>
      <div className="site-section site-events-section">
        <div className="wrapper">
          <header className="site-header text-center mb-40">
            <h2 className="site-title site-title-big">Latest Blog Posts</h2>
            <p>
              Sed aliquet leo eget accumsan commodo. Phasellus commodo gravida
              vestibulum. Aenean a semper neque, sit.
            </p>
          </header>
          <div className="events-content-wrapper">
            <div className="column-row">
              {blogItems &&
                blogItems.map(({title, location, date, time, link, image}, index) => {
                  return (
                    <div key={`${title}-${index}`} className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
                      <BlogItem
                        image={image}
                        location={location}
                        title={title}
                        date={date}
                        time={time}
                        buttonText="Find out more"
                        link={link}
                      />
                    </div>
                  )
                })}
              
            </div>
          </div>
        </div>
      </div>
    </BlogStyle>
  )
}

export default Blogs
