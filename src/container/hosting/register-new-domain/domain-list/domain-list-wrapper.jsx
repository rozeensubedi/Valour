import { Link } from "gatsby"
import React from "react"
import DomainListStyle from "./domain-list.style"

function DomainListWrapper({ domainList }) {

  return (
   <DomainListStyle>
     <div className="domain-section-content">
      <h3>
        New domains <span>available</span>
      </h3>
      <ul className="domain-list">
        {domainList && domainList.map(({name, link}, index) => {
          return (
            <li key={`domainList${index}`}>
              <span>{name}</span>
              <Link className="button button-medium button-rounded-medium" to={link}>Register</Link>
            </li>
          )
        })}
      </ul>
    </div>
   </DomainListStyle>
  )
}

export default DomainListWrapper
