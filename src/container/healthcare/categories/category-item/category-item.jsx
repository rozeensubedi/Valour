import React from "react"
import CategoryItemStyle from "./category-item.style"

function CategoryItem({ icon, title, content, animationAttribute }) {
  return (
    <CategoryItemStyle className="column column-4 column-sm-6 column-xs-12 mb-sm-30" data-aos={animationAttribute}>
      <div className="categories-section-content">
        <div className="categories-image"  aria-label={`Icon representing ${title}`} role="img">{icon}</div>
        <div className="categories-detail">
          <h3 className="site-title site-title-medium">{title}</h3>
          <div className="categories-detail-info" dangerouslySetInnerHTML={{ __html: content }}></div>
          
        </div>
      </div>
    </CategoryItemStyle>
  )
}

export default CategoryItem
