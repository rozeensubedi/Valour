import React, { useEffect, useState } from "react"
import SearchDomainStylingWrapper from "./search-domain.style"
import { Link } from "gatsby"
import DomainSearchBar from "./domain-search-bar/domain-search-bar";

function SearchDomain({ domainList }) {
  const [domainNames, setDomainNames] = useState([]);

  useEffect(() => {
    const names = domainList.map((domain) => domain.name);
    setDomainNames(names);
  }, [domainList]);

  return (
    <SearchDomainStylingWrapper>
      <div className="site-section site-search-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12">
              <div className="search-section-content">
                <h2 className="site-title site-title-big mb-40">
                  Find Your Best Domain Name
                </h2>
                <div className="search-bar">
                  <DomainSearchBar domainNames={domainNames}/>
                  
                  <ul className="domain-list-pricing">
                    {domainList.length > 0 &&
                      domainList.map(({name, price}, index) => {
                        return (
                          <li key={`domainList${index}`} className="domain-item-pricing">
                            {name} <br /> {price}
                          </li>
                        )
                      })}

                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SearchDomainStylingWrapper>
  )
}

export default SearchDomain
