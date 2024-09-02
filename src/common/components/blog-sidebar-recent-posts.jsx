import { Link } from "gatsby"
import React from "react"

function RecentPosts(
  {blogs}
) {
  return (
    <div className="blog-sidebar blog-recent-post">
      <h3 className="site-title site-title-medium mb-30">Recent Posts</h3>
      <ul>
        {blogs && blogs.map((blogItem, index) => {
          return (
            <li key={`blogs-detail-blog-${index}`}>
              <h4>
                <Link to={blogItem.link}
                  aria-label="Visit our Blog Page"
                  target="_blank"
                  rel="noopener noreferrer"
                >{blogItem.title}</Link>
              </h4>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default RecentPosts
