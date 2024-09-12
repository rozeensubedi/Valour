import React from "react"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import HealthcareLayout from "../../healthcare-layout"
import { graphql, useStaticQuery } from "gatsby"

function BlogDetail({ location }) {

  const { state = {} } = location || {}; // Fallback for location.state being undefined

  const bannerTitle = state.title || "Default Title";
  const bannerContent = state.description || "Default Description";
  const content = state.content || "<p>No content available</p>";
  const imageSrc = state.image || null; // Assuming you handle the absence of images in your componen

  const data = useStaticQuery(graphql`
    query healthcareBlogDetail {
      allHealthcareJson {
        edges {
          node {
            healthcareBlogs {
              animationAttribute
              author
              content
              date
              link
              tags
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

  const { healthcareBlogs } = data.allHealthcareJson.edges[0].node

  return (
    <HealthcareLayout
      bannerTitle={bannerTitle}
      bannerContent={bannerContent}
    >
      <BlogDetailContent
        title={bannerTitle}
        blogs={healthcareBlogs}
        imageSrc={imageSrc}
      >
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </BlogDetailContent>
    </HealthcareLayout>
  )
}

export default BlogDetail
