import React from "react"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import { data } from "../../../../common/data/healthcare"
import HealthcareLayout from "../../healthcare-layout"
import { graphql, useStaticQuery } from "gatsby"

function BlogDetail({ pageContext }) {
  const data = useStaticQuery(graphql`
    query healthcareBlogDetail {
      allHealthcareJson {
        edges {
          node {
            healthcareBlogItemInfo {
              content
              title
            }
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

  const {healthcareBlogItemInfo, healthcareBlogs} = data.allHealthcareJson.edges[0].node;

  const { blogItemInfo, blogs } = data

  return (
    <HealthcareLayout
      bannerTitle={"Blog Title"}
      bannerContent={"Blog SemiTitle"}
      pageContext={pageContext}
    >
      <BlogDetailContent title={healthcareBlogItemInfo.title} blogs={healthcareBlogs}>
        {healthcareBlogItemInfo.content}
      </BlogDetailContent>
    </HealthcareLayout>
  )
}

export default BlogDetail
