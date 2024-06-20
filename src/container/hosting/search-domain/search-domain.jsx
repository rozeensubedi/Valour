import React from "react"
import SearchDomainStylingWrapper from "./search-domain.style"

function SearchDomain() {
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
                        <option>.com</option>
                        <option>.com</option>
                        <option>.com</option>
                        <option>.com</option>
                        <option>.com</option>
                        <option>.com</option>
                      </select>
                    </div>
                    <button>Search</button>
                  </form>
                  <ul className="domain-list-pricing">
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
                    <li className="domain-item-pricing">
                      .com <br /> $9.88
                    </li>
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
