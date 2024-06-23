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
              <a href={link}>Register</a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default DomainListWrapper
