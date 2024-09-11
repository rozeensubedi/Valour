import React from "react"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import HealthcareLayout from "../../healthcare-layout"
import { graphql, useStaticQuery } from "gatsby"

function BlogDetail({ location }) {
  console.log(location);

  const {content, image, title, description} = location.state;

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

  const { healthcareBlogs} = data.allHealthcareJson.edges[0].node;


  return (
    <HealthcareLayout
      bannerTitle={title}
      bannerContent={description}
    >
      <BlogDetailContent title={title} blogs={healthcareBlogs} imageSrc={image}>
       <div dangerouslySetInnerHTML={{__html: content}}/>
             </BlogDetailContent>
    </HealthcareLayout>
  )
}

export default BlogDetail
