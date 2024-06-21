import React from "react"
import Layout from "../../layout"
import Faq from "../../faq/faq"
import { data } from "../../../../common/data/hosting"
import ContactUs from "../../contact-us/contact-us"

function FaqPage() {
  return (
    <Layout>
      <Faq faq={data.faq} />
      <ContactUs/>
    </Layout>
  )
}

export default FaqPage
