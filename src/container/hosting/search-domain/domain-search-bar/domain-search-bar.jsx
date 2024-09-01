import React from "react"
import { Link } from "gatsby"
import SearchBarStyle from "./search-bar.style"

function DomainSearchBar({domainNames}) {
  return (
    <SearchBarStyle>
    <input type="text" placeholder="Search domain name here" />
    <div className="domain-select">
      <select>
        {domainNames && domainNames.map(name => {
          return <option key={`domainName${name}`}>{name}</option>
        })}
      </select>
    </div>
    <Link className="button" to={"/domain"}>Search</Link>
  </SearchBarStyle>
  )
}

export default DomainSearchBar
