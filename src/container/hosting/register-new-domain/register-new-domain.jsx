import React from "react"
import RegisterNewDomainWrapper from "./register-new-domain.style"
import DomainListWrapper from "./domain-list/domain-list-wrapper"
import { graphql, useStaticQuery } from "gatsby"

function RegisterNewDomain({ domainListOne, domainListTwo }) {
  const data = useStaticQuery(graphql`
    query hostingDomain {
      allHostingJson {
        edges {
          node {
            hostingDomainListOne {
              link
              name
            }
            hostingDomainListTwo {
              link
              name
            }
          }
        }
      }
    }
  `)

  const { hostingDomainListOne, hostingDomainListTwo } = data.allHostingJson.edges[0].node


  return (
    <RegisterNewDomainWrapper className="site-section site-domain-section">
      <div className="wrapper">
        <header className="section-header section-header-center">
          <h2 className="site-title site-title-big">
            Looking to secure the ideal domain for your brand?
          </h2>
          <div className="section-subtitle">
            Explore customized domain options that perfectly align with your
            vision and goals.
          </div>
        </header>
      </div>
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-6 column-sm-12 mb-sm-50">
            <DomainListWrapper domainList={hostingDomainListOne} />
          </div>
          <div className="column column-6 column-sm-12">
            <DomainListWrapper domainList={hostingDomainListTwo} />
          </div>
        </div>
      </div>
    </RegisterNewDomainWrapper>
  )
}

export default RegisterNewDomain
