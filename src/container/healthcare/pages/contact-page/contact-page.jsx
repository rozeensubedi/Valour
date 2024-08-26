import React from 'react'
import HealthcareLayout from '../../healthcare-layout'
import Categories from '../../categories/categories'
import ContactUs from '../../contact/contact'
import Cta from '../../cta/cta'
import { data } from '../../../../common/data/healthcare'

function ContactPage({pageContext}) {
  return (
    <HealthcareLayout
    navItems={data.navItems}
    bannerTitle={'Contact Us'}
    bannerContent={'Reach out to us today'}
    pageContext={pageContext}
    >
        <Categories category={data.category}/>
        <ContactUs/>
        <Cta/>
    </HealthcareLayout>
  )
}

export default ContactPage