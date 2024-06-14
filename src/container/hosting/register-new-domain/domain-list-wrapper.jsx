import React from "react"

function DomainListWrapper({ domainList }) {
  return (
    <div className="column-wrapper domain-list-wrapper">
      <h3>
        New domains <span>available</span>
      </h3>
      <ul>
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
