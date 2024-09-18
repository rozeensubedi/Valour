import React from "react"
import BlogPageStyle from "./blog-page.style"
import Header from "../../header/header"
import HostingStyle from "../../hosting.style"
import data from "../../../../common/data/hosting-data/hosting.json"
import Footer from "../../footer/footer"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"
import BlogDetailContent from "../../../../common/components/blog-detail-content"

function BlogPage({ pageContext }) {
  const { blogItem } = pageContext

  return (
    <>
      <HostingStyle />
      <BlogPageStyle>
        <Header />
        <div className="blog-page-banner">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-12">
                <h2 className="site-title site-title-big mb-10">
                  {blogItem.title}
                </h2>
                <div className="blog-bammer-header">
                  <ul>
                    <li>
                      <a href="/">Home</a>
                      <MdKeyboardDoubleArrowRight />
                    </li>

                    <li>
                      <a href="/">{blogItem.title}</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <BlogDetailContent
          title={blogItem.title}
          blogs={data[0].hostingBlogItems}
          image={blogItem.image}
        >
          {blogItem.content}
        </BlogDetailContent>
        <Footer />
      </BlogPageStyle>
    </>
  )
}

export default BlogPage
