import React from 'react'
import HealthcareLayout from '../../healthcare-layout'
import Service from '../../services/services'
import Faq from '../../faq/faq'
import Team from '../../team/team'
import Partner from '../../partner/partner'
import LatestBlog from '../../latest-post/latest-post'

function ServicePage() {
  return (
    <HealthcareLayout>
        <Service/>
        <Faq/>
        <Team/>
        <Partner/>
        <LatestBlog/>
    </HealthcareLayout>
  )
}

export default ServicePage