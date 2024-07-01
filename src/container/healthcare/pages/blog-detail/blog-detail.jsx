import React from 'react'
import BlogDetailContent from '../../../../common/components/blog-detail-content'
import { data } from '../../../../common/data/healthcare'


function BlogDetail() {

  const {blogItemInfo, blogs} = data;
  console.log("blogItemInfo")
  console.log(blogItemInfo)
  return (
    <div>
        <BlogDetailContent
          title={blogItemInfo.title}
          blogs={blogs}
        >
          {blogItemInfo.content}
        </BlogDetailContent>
    </div>
  )
}

export default BlogDetail