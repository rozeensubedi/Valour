import React from 'react'
import HealthcareLayout from '../../healthcare-layout'
import Categories from '../../categories/categories'
import ContactUs from '../../contact/contact'
import Cta from '../../cta/cta'

function ContactPage() {
  return (
    <HealthcareLayout>
        <Categories/>
        <ContactUs/>
        <Cta/>
    </HealthcareLayout>
  )
}

export default ContactPage