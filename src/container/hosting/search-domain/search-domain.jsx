import React, { useEffect, useState } from "react"
import SearchDomainStylingWrapper from "./search-domain.style"
import { Link } from "gatsby"

function SearchDomain({ domainList }) {
  const [domainName, setDomainName] = useState([])
  useEffect(() => {
    let newName = []
    domainList.forEach(element => {
      newName.push(element.name)
    })
    setDomainName(newName)
  }, [])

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
                  <form>
                    <input type="text" placeholder="Search domain name here" />
                    <div className="domain-select">
                      <select>
                        {domainName.map((name) => {
                          return <option key={`domainName${name}`}>{name}</option>
                        })}
                      </select>
                    </div>
                   <Link to={'/domain'}>
                   <button>Search</button></Link>
                  </form>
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
