import React from "react"

import Footer from "./footer/footer"
import { data } from "../../common/data/hosting"
import HostingStyle from "./hosting.style"
import PageBanner from "./page-banner/page-banner"
import '../../common/assets/css/index.css';
import { Seo } from "../../common/components/seo"

function Layout({ children,bannerSemiTitle, navItems,buttonText, bannerTitle, bannerContent, bannerImage, pageContext}) {
  const {siteMetadata} = pageContext;
  console.log(siteMetadata);
  return (
    <>
      <HostingStyle />
      <Seo
      title={siteMetadata.title}
      description={siteMetadata.description}
      author={siteMetadata.author}
     />
      <div className="page-layout">
        <PageBanner
          navItems={navItems}
          title={bannerTitle}
          semiTitle={bannerSemiTitle}
          content={bannerContent}
          buttonText={buttonText}
          image={bannerImage}
        />
        {children}
        <Footer
          navItems={data.navItems}
          footerAcceptedPayments={data.footerAcceptedPayments}
        />
      </div>
    </>
  )
}

export default Layout
