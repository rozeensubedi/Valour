import React from "react"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import HealthcareLayout from "../../healthcare-layout"
import data  from "../../../../common/data/healthcare-data/healthcare.json";

function BlogDetail({ pageContext }) {

  const {blogItem} = pageContext;
  const {title, content, image, description} = blogItem;
  console.log(data);

  return (
    <HealthcareLayout
      bannerTitle={title}
      bannerContent={description}
    >
      <BlogDetailContent
        title={title}
        blogs={data[0].healthcareBlogs}
        image={image}
      >
        {content}
      </BlogDetailContent>
    </HealthcareLayout>
  )
}

export default BlogDetail
