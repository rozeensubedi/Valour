import React from "react"
import CategoriesStyle from "./categories.style"
import { data } from "../../../common/data/healthcare/index"
import CategoryItem from "./category-item"

function Categories() {
  const { category } = data
  console.log(category);
  return (
    <CategoriesStyle>
      <div className="site-section site-categories-section">
        <div className="wrapper">
          <div className="column-row">
            {category.map(({title, content, icon}, index) => {
            
              return (
                <CategoryItem key={`category${index}`} title={title} content={content} icon={icon}/>
              )
            })}
          </div>
        </div>
      </div>
    </CategoriesStyle>
  )
}

export default Categories
