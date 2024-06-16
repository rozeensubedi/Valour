import React from "react"
import SearchDomainStylingWrapper from "./search-domain.style"

function SearchDomain() {
  return (
    <SearchDomainStylingWrapper>
      <div className="wrapper">
      <h2>Find Your Best Domain Name</h2>
      <div className="search-bar">
        <form>
          <input type="text" placeholder="Search domain name here" />
          <div>
            <select></select>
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
    </SearchDomainStylingWrapper>
  )
}

export default SearchDomain
