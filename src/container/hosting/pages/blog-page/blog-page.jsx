import React from "react"
import BlogPageStyle from "./blog-page.style"
import Header from "../../header/header"
import HostingStyle from "../../hosting.style"
import { data } from "../../../../common/data/hosting/index"
import blogImg from "../../../../common/assets/images/hosting/blog/blog-img-two.webp"
import Footer from "../../footer/footer"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"
import BlogDetailContent from "../../../../common/components/blog-detail-content"


function BlogPage() {

  const {blogItemInfo, blogItems} = data;

  return (
    <>
      <HostingStyle />
      <BlogPageStyle>

      <Header navItems={data.navItems} />
      <div className="blog-page-banner">
            <div className="wrapper">
              <div className="column-row">
                <div className="column column-12">
                  <h2 className="site-title site-title-big mb-10">
                    How Does Website Hosting Work?
                  </h2>
                  <div className="blog-bammer-header">
                    <ul>
                      <li>
                        <a href="">Home</a>
                        <MdKeyboardDoubleArrowRight />
                      </li>
                    
                      <li>
                        <a href="">How Does Website Hosting Work?</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        <BlogDetailContent
        title={blogItemInfo.title}
        blogs={blogItems}
        >
{blogItemInfo.content}
        </BlogDetailContent>
       <Footer
       navItems={data.navItems}
       footerAcceptedPayments={data.footerAcceptedPayments}
       />
      </BlogPageStyle>
    </>
  )
}

export default BlogPage
