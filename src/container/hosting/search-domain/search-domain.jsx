import React, { useEffect, useState } from "react"
import SearchDomainStylingWrapper from "./search-domain.style"
import DomainSearchBar from "./domain-search-bar/domain-search-bar"
import { graphql, useStaticQuery } from "gatsby"
function SearchDomain() {
  const data = useStaticQuery(graphql`
    query hostingSearchDomain {
      allHostingJson {
        edges {
          node {
            hostingDomainList {
              link
              name
              price
            }
          }
        }
      }
    }
  `)

  const {hostingDomainList} = data.allHostingJson.edges[0].node;

  const [domainNames, setDomainNames] = useState([])
  useEffect(() => {
    const names = hostingDomainList.map(domain => domain.name)
    setDomainNames(names)
  }, [hostingDomainList])
  return (
    <SearchDomainStylingWrapper className="site-section site-search-section">
      <div className="wrapper">
        <div className="search-section-content">
          <h2 className="site-title site-title-big mb-40">
            Discover Your Perfect Domain Name
          </h2>
          <div className="search-bar">
            <DomainSearchBar domainNames={domainNames} />
            <ul className="domain-list-pricing">
              {hostingDomainList.length > 0 &&
                hostingDomainList.map(({ name, price }, index) => {
                  return (
                    <li
                      key={`domainList${index}`}
                      className="domain-item-pricing"
                    >
                      {name} <br /> {price}
                    </li>
                  )
                })}
            </ul>
          </div>
        </div>
      </div>
    </SearchDomainStylingWrapper>
  )
}
export default SearchDomain
