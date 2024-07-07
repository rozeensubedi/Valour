import React from "react"
import BlogPageStyle from "./blog-page.style"
import Header from "../../header/header"
import HostingStyle from "../../hosting.style"
import { data } from "../../../../common/data/hosting/index"
import blogImg from "../../../../common/assets/images/hosting/blog/blog-img-two.webp"
import Footer from "../../footer/footer"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"
import BlogDetailContent from "../../../../common/components/blog-detail-content"
import Layout from "../../layout"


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
        {/* <div>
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
          <div className="blog-page-content">
            <div className="wrapper">
              <div className="column-row">
                <div className="column column-8 column-sm-12">
                  <div className="blog-content-image mb-20">
                    <img src={blogImg} alt="Blog Content Image"></img>
                  </div>
                  <div className="blog-content-header">
                    <h3 className="site-title site-title-medium">
                      How Does Website Hosting Work?
                    </h3>
                  </div>
                  <div className="blog-content-info">
                    <p>
                      Website hosting is the backbone of your online presence,
                      enabling your website to be accessible to users across the
                      internet.
                    </p>
                    <p>
                      Website hosting is the backbone of your online presence,
                      enabling your website to be accessible to users across the
                      internet. Understanding how website hosting works is
                      essential for anyone looking to establish a digital
                      footprint, whether it’s a personal blog, a business
                      website, or an online store. In essence, website hosting
                      involves storing your website’s files and data on a
                      server, making them available to visitors who type in your
                      domain name.
                    </p>
                    <p>
                      Server basics a server is a powerful computer that’s
                      always connected to the internet. Hosting companies
                      maintain these servers in data centers, equipped with
                      high-speed internet connections, backup power supplies,
                      and security measures to ensure continuous website
                      availability.
                    </p>
                    <p>
                      Uploading Website Files: When you create a website, you
                      generate various files such as HTML, CSS, JavaScript,
                      images, and videos. These files collectively form your
                      website’s content. These files need to be uploaded to a
                      server for others to access.
                    </p>
                    <p>
                      Domain Name System (DNS): Every website has an associated
                      domain name (e.g., www.example.com). When a user enters
                      your domain name in their web browser, the browser sends a
                      request to a Domain Name System (DNS) server to translate
                      the human-readable domain into an IP address, which is a
                      unique numerical identifier for a server.
                    </p>
                    <p>
                      Hosting Servers and IP Address: The DNS server directs the
                      request to the hosting company’s server associated with
                      your domain name. Each server has an IP address. Think of
                      this like the street address of a physical location on the
                      internet.
                    </p>
                    <p>
                      {" "}
                      Retrieving Website Content: Once the browser knows the IP
                      address, it connects to the hosting server and requests
                      the website’s files. The server then sends the requested
                      files back to the browser, which assembles and displays
                      the web page to the user.
                    </p>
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
                    <div className="blog-sidebar blog-recent-post">
                      <h3 className="site-title site-title-medium mb-30">
                        Recent Posts
                      </h3>
                      <ul>
                        <li>
                          <h4>
                            <a href="">How Does Website Hosting Work?</a>
                          </h4>
                        </li>
                        <li>
                          <h4>
                            <a href="">How can I Host My Own Website?</a>
                          </h4>
                        </li>
                        <li>
                          <h4>
                            <a href="">
                              Can I Buy Hosting Without a Domain Name?
                            </a>
                          </h4>
                        </li>
                        <li>
                          <h4>
                            <a href="">Do I Need Web Hosting for WordPress?</a>
                          </h4>
                        </li>
                        <li>
                          <h4>
                            <a href="">Do You Offer a Script Auto-Installer?</a>
                          </h4>
                        </li>
                      </ul>
                    </div>
                    <div className="blog-sidebar blog-page-comment">
                      <h3 className="site-title site-title-medium mb-30">
                        Recent Comments
                      </h3>
                      <p>No comments to show.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Footer
            navItems={data.navItems}
            footerAcceptedPayments={data.footerAcceptedPayments}
          />
        </div> */}
      </BlogPageStyle>
    </>
  )
}

export default BlogPage
