import React from 'react'
import BlogDetailContent from '../../../../common/components/blog-detail-content'
import { data } from '../../../../common/data/healthcare'
import HealthcareLayout from '../../healthcare-layout';


function BlogDetail({pageContext}) {

  const {blogItemInfo, blogs} = data;

  return (
    <HealthcareLayout
    bannerTitle={'Blog Title'}
    bannerContent={'Blog SemiTitle'}
    pageContext={pageContext}
    >
        <BlogDetailContent
          title={blogItemInfo.title}
          blogs={blogs}
        >
          {blogItemInfo.content}
        </BlogDetailContent>
    </HealthcareLayout>
  )
}

export default BlogDetail