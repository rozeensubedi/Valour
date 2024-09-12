import React from "react"
import HealthcareLayout from "../../healthcare-layout"
import RecentPosts from "../../../../common/components/blog-sidebar-recent-posts"
import BlogSidebarRecentComments from "../../../../common/components/blog-sidebar-recent-comments"
import { FaRegCalendarAlt, FaRegUserCircle } from "react-icons/fa"
import BlogListStyle from "./blog-list.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

function BlogList({ pageContext }) {
  const data = useStaticQuery(graphql`
    query heathcareBlogList {
      allHealthcareJson {
        edges {
          node {
            healthcareBlogs {
              animationAttribute
              author
              content
              description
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
      bannerTitle={"Health Insights & Wellness Tips"}
      bannerContent={
        "Discover expert advice, the latest health trends, and practical wellness tips to support your journey towards a healthier life. Our blog features articles on medical breakthroughs, nutrition, fitness, mental health, and more to help you make informed decisions about your well-being."
      }
      pageContext={pageContext}
    >
      <BlogListStyle>
        <div className="site-section blog-list-content">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-8 column-sm-12">
                <div className="blog-list-content">
                  {healthcareBlogs &&
                    healthcareBlogs.map(
                      (
                        {
                          author,
                          content,
                          description,
                          date,
                          image,
                          link,
                          tags,
                          title,
                        },
                        index
                      ) => {
                        const newImage = getImage(image.childImageSharp)
                        return (
                          <article key={`${title}-${index}`} className="mb-50">
                            <div className="blog-list-image mb-20">
                              <GatsbyImage
                                image={newImage}
                                alt={`Blog item - ${index}`}
                              />
                              <div className="blog-list-category">
                                {tags &&
                                  tags.map((tagItem, index) => {
                                    return (
                                      <Link to={link}>
                                        <span
                                          className="tag-wrapper"
                                          key={`${tagItem}-${index}`}
                                        >
                                          {tagItem}
                                        </span>
                                      </Link>
                                    )
                                  })}
                              </div>
                            </div>
                            <div className="blog-list-detail">
                              <div className="blog-list-meta mb-10">
                                <Link to={link}
                                  state={{
                                    title: title,
                                    description:
                                    description,
                                    content: content,
                                    image: newImage.images.fallback.src,
                                  }}
                                >
                                  <span>
                                    <FaRegCalendarAlt color="var(--site-primary-color)" />
                                    {author}
                                  </span>
                                </Link>
                                <Link to={link}
                                  state={{
                                    title: title,
                                    description:
                                    description,
                                    content: content,
                                    image: newImage.images.fallback.src,
                                  }}
                                >
                                  <span>
                                    <FaRegUserCircle color="var(--site-primary-color)" />
                                    {date}
                                  </span>
                                </Link>
                              </div>
                              <h3 className="site-title site-title-medium">
                                <Link to={link}
                                  state={{
                                    title: title,
                                    description:
                                    description,
                                    content: content,
                                    image: newImage.images.fallback.src,
                                  }}
                                >{title}</Link>
                              </h3>
                              <p>{description}</p>
                              <Link
                                className="button"
                                to={link}
                                state={{
                                  title: title,
                                  description:
                                  description,
                                  content: content,
                                  image: newImage.images.fallback.src,
                                }}
                              >
                                View In Detail
                              </Link>
                            </div>
                          </article>
                        )
                      }
                    )}
                </div>
              </div>
              <div className="column column-4 column-sm-12">
                <div className="blog-page-sidebar">
                  <div className="blog-sidebar blog-page-search">
                    <h3 className="site-title site-title-medium mb-30">
                      Search
                    </h3>
                    <form action="" className="search-button">
                      <input type="text" />
                      <button>Search</button>
                    </form>
                  </div>
                  <RecentPosts blogs={healthcareBlogs} />
                  <BlogSidebarRecentComments />
                </div>
              </div>
            </div>
          </div>
        </div>
      </BlogListStyle>
    </HealthcareLayout>
  )
}

export default BlogList
