import { Link } from "gatsby"
import React from "react"

function DomainListWrapper({ domainList }) {

  return (
    <div className="domain-section-content">
      <h3>
        New domains <span>available</span>
      </h3>
      <ul className="domain-list">
        {domainList.map(({name, link}, index) => {
          return (
            <li key={`domainList${index}`}>
              <span>{name}</span>
              <Link to={link}>Register</Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default DomainListWrapper
