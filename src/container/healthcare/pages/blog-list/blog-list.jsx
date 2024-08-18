import React from "react"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import { data } from "../../../../common/data/healthcare"
import HealthcareLayout from "../../healthcare-layout"
import RecentPosts from "../../../../common/components/blog-sidebar-recent-posts"
import BlogSidebarRecentComments from "../../../../common/components/blog-sidebar-recent-comments"
import BlogListImgOne from "../../../../common/assets/images/healthcare/blog/blog-img-one.webp"
import { FaRegCalendarAlt, FaRegUserCircle } from "react-icons/fa"
import BlogListStyle from "./blog-list.style"

function BlogList({ pageContext }) {
  const { blogItemInfo, blogs } = data
  console.log(blogs)

  return (
    <HealthcareLayout
      bannerTitle={"Blogs"}
      bannerContent={"Blog SemiTitles"}
      pageContext={pageContext}
    >
      <BlogListStyle>
        <div className="site-section blog-list-content">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-8">
                <div className="blog-list-content">
                  <article className="mb-50">
                    <div className="blog-list-image mb-20">
                      <img src={BlogListImgOne} alt="Blog list image" />
                      <div class="blog-list-category">
                        <span>Medical</span>
                      </div>
                    </div>
                    <div className="blog-list-detail">
                      <div class="blog-list-meta mb-10">
                        <span>
                          <FaRegCalendarAlt color="var(--site-primary-color)" />
                          Admin
                        </span>
                        <span>
                          <FaRegUserCircle color="var(--site-primary-color)" />
                          June 11, 2024
                        </span>
                      </div>
                      <h3 class="site-title site-title-medium">
                        Transplantation Techniques &amp; Heart Surgery
                      </h3>
                      <p>
                        Litora senectus sagittis eros habitant nullam dapibus
                        dui facilisi. Nam leo habitasse. Dui morbi quisque
                        Vulputate suspendisse odio nec eget lorem. Pede
                        inceptos. Congue elementum justo a nascetur nibh, duis
                        enim cum dui, molestie molestie sem ornare lorem luctus
                        ad id nostra imperdiet consectetuer Class habitant nam
                        Augue est posuere a. Facilisi sit lacinia, erat.
                      </p>
                      <a className="button" href="/blog-item">
                        Read More
                      </a>
                    </div>
                  </article>
                  <article>
                    <div className="blog-list-image mb-20">
                      <img src={BlogListImgOne} alt="Blog list image" />
                      <div class="blog-list-category">
                        <span>Medical</span>
                      </div>
                    </div>
                    <div className="blog-list-detail">
                      <div class="blog-list-meta mb-10">
                        <span>
                          <FaRegCalendarAlt color="var(--site-primary-color)" />
                          Admin
                        </span>
                        <span>
                          <FaRegUserCircle color="var(--site-primary-color)" />
                          June 11, 2024
                        </span>
                      </div>
                      <h3 class="site-title site-title-medium">
                        Transplantation Techniques &amp; Heart Surgery
                      </h3>
                      <p>
                        Litora senectus sagittis eros habitant nullam dapibus
                        dui facilisi. Nam leo habitasse. Dui morbi quisque
                        Vulputate suspendisse odio nec eget lorem. Pede
                        inceptos. Congue elementum justo a nascetur nibh, duis
                        enim cum dui, molestie molestie sem ornare lorem luctus
                        ad id nostra imperdiet consectetuer Class habitant nam
                        Augue est posuere a. Facilisi sit lacinia, erat.
                      </p>
                      <a className="button" href="/blog-item">
                        Read More
                      </a>
                    </div>
                  </article>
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
                  <RecentPosts blogs={blogs} />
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
