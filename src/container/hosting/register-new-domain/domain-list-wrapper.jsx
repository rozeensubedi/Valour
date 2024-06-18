import React from "react"

function DomainListWrapper({ domainList }) {
  return (
    <div className="domain-section-content">
      <h3>
        New domains <span>available</span>
      </h3>
      <ul className="domain-list">
        {domainList.map(item => {
          return (
            <li>
              <span>{item}</span>
              <a href="#">Register</a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default DomainListWrapper
