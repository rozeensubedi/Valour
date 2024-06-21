import React from 'react'
import Layout from '../../layout'
import SearchDomain from '../../search-domain/search-domain'
import RegisterNewDomain from '../../register-new-domain/register-new-domain'
import Faq from '../../faq/faq'
import { data } from '../../../../common/data/hosting'

function Domain() {
  return (
    <Layout>
        <SearchDomain domainList={data.domainList}/>
        <RegisterNewDomain
        domainListOne={data.domainListOne}
        domainListTwo={data.domainListTwo}
        />
        <Faq faq={data.faq}/>
    </Layout>
  )
}

export default Domain