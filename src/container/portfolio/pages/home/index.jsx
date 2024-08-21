import React from "react"
import Service from "../../service/service"
import "../../../../common/assets/css/index.css"
import PortfolioStyle from "../../portfolio.style"
import AboutMe from "../../about-me/about-me"
import RecentWork from "../../recent-works/recent-work"
function Index() {
  return (
    <>
    <PortfolioStyle/>
      <Service />
      <AboutMe/>
      <RecentWork/>
    </>
  )
}

export default Index
