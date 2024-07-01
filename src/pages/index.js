import React, { useEffect } from "react"
import Hosting from "./hosting"
import HealthCare from "./healthcare"
import "../common/assets/css/index.css"
import Agency from "../pages/agency"
import BlogDetail from "../container/healthcare/pages/blog-detail/blog-detail"
import AOS from "aos"
import "aos/dist/aos.css"

function Index() {
  useEffect(() => {
    AOS.init({ duration: 1000 })
  }, [])
  return (
    <div>
      <HealthCare />
    </div>
  )
}

export default Index
