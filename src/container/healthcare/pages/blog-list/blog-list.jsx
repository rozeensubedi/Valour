import React from "react"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import { data } from "../../../../common/data/healthcare"
import HealthcareLayout from "../../healthcare-layout"
import RecentPosts from "../../../../common/components/blog-sidebar-recent-posts"
import BlogSidebarRecentComments from "../../../../common/components/blog-sidebar-recent-comments"

function BlogList({ pageContext }) {
  const { blogItemInfo, blogs } = data

  return (
    <HealthcareLayout
      bannerTitle={"Blogs"}
      bannerContent={"Blog SemiTitles"}
      pageContext={pageContext}
    >
      <div className="column-row">
        <div className="column column-8">

        </div>
        <div className="column column-4 column-sm-12">
          <div className="blog-page-sidebar">
            <div className="blog-sidebar blog-page-search">
              <h3 className="site-title site-title-medium mb-30">Search</h3>
              <form action="" className="search-button">
                <input type="text" />
                <button>Search</button>
              </form>
            </div>
            <RecentPosts blogs={blogs} />
            <BlogSidebarRecentComments />
          </div>
        </div>
      </div>
    </HealthcareLayout>
  )
}

export default BlogList
