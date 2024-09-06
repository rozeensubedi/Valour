import React from "react"
import CategoriesStyle from "./categories.style"
import CategoryItem from "./category-item/category-item"
import { graphql, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function Categories() {
  const data = useStaticQuery(graphql`
    query heathcareCategory {
      allHealthcareJson {
        edges {
          node {
            healthcareCategory {
              animationAttribute
              content
              icon
              title
            }
          }
        }
      }
    }
  `)

  const { healthcareCategory } = data.allHealthcareJson.edges[0].node
  return (
    <CategoriesStyle>
      <div className="site-section site-categories-section">
        <div className="wrapper">
          <div className="column-row">
            {healthcareCategory &&
              healthcareCategory.map(
                ({ title, content, icon, animationAttribute = "" }, index) => {
                  let Icon = socialIcons[icon]
                  return (
                    <CategoryItem
                      animationAttribute={animationAttribute}
                      key={`category${index}`}
                      title={title}
                      content={content}
                      icon={<Icon/>}
                      altText={`Icon representing ${title}`}
                    />
                  )
                }
              )}
          </div>
        </div>
      </div>
    </CategoriesStyle>
  )
}

export default Categories
