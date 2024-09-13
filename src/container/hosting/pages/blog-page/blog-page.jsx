import React from "react"
import BlogPageStyle from "./blog-page.style"
import Header from "../../header/header"
import HostingStyle from "../../hosting.style"
import Footer from "../../footer/footer"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import { graphql, useStaticQuery } from "gatsby"

function BlogPage({ location }) {

  const { state = {} } = location || {}; // Fallback for location.state being undefined

  const bannerTitle = state.title || "Default Title";
  const content = state.content || "<p>No content available</p>";
  const imageSrc = state.image || null; // Assuming you handle the absence of images in your componen

  const data = useStaticQuery(graphql`
    query hostingBlogPage {
      allHostingJson {
        edges {
          node {
            hostingBlogItemInfo {
              content
              title
            }
            hostingBlogItems {
              buttonText
              cat
              commentsCount
              content
              link
              publishedAt
              title
              image {
                publicURL
              }
            }
          }
        }
      }
    }
  `)

  const { hostingBlogItemInfo, hostingBlogItems } =
    data.allHostingJson.edges[0].node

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
                  How Does Website Hosting Work?
                </h2>
                <div className="blog-bammer-header">
                  <ul>
                    <li>
                      <a href="">Home</a>
                      <MdKeyboardDoubleArrowRight />
                    </li>

                    <li>
                      <a href="">How Does Website Hosting Work?</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <BlogDetailContent
          title={bannerTitle}
          blogs={hostingBlogItems}
          image={imageSrc}
        >
          {content}
        </BlogDetailContent>
        <Footer />
      </BlogPageStyle>
    </>
  )
}

export default BlogPage
