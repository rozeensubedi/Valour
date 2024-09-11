import React from "react"
import BlogPageStyle from "./blog-page.style"
import Header from "../../header/header"
import HostingStyle from "../../hosting.style"
import Footer from "../../footer/footer"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import { graphql, useStaticQuery } from "gatsby"

function BlogPage({ location }) {
  console.log(location)
  const { state } = location
  const data = useStaticQuery(graphql`
    query HostingBlogQuery {
      allHostingJson {
        edges {
          node {
            hostingBlogItems {
              buttonText
              cat
              commentsCount
              link
              publishedAt
              title
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `)

  const { hostingBlogItems } = data.allHostingJson.edges[0].node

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
                      <a href="/">Home</a>
                      <MdKeyboardDoubleArrowRight />
                    </li>

                    <li>
                      <a href="/">How Does Website Hosting Work?</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <BlogDetailContent
          title={state.title}
          blogs={hostingBlogItems}
          imageSrc={state.imageSrc}
        >
          <div dangerouslySetInnerHTML={{ __html: state.content }} />
        </BlogDetailContent>
        <Footer />
      </BlogPageStyle>
    </>
  )
}

export default BlogPage
