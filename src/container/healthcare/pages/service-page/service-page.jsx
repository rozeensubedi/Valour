import React from 'react'
import HealthcareLayout from '../../healthcare-layout'
import Service from '../../services/services'
import Faq from '../../faq/faq'
import Team from '../../team/team'
import Partner from '../../partner/partner'
import LatestBlog from '../../latest-post/latest-post'
import { data } from '../../../../common/data/healthcare'

function ServicePage() {
  return (
    <HealthcareLayout
    navItems={data.navItems}
    bannerTitle={'Services'}
    bannerContent={'More about our Services'}
  >
        <Service/>
        <Faq/>
        <Team/>
        <Partner/>
        <LatestBlog/>
    </HealthcareLayout>
  )
}

export default ServicePage