import React from "react"
import CategoriesStyle from "./categories.style"
import CategoryItem from "./category-item/category-item"

function Categories({category}) {
  return (
    <CategoriesStyle>
      <div className="site-section site-categories-section">
        <div className="wrapper">
          <div className="column-row">
            {category && category.map(
              ({ title, content, icon, animationAttribute = "" }, index) => {
                return (
                  <CategoryItem
                    animationAttribute={animationAttribute}
                    key={`category${index}`}
                    title={title}
                    content={content}
                    icon={icon}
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
