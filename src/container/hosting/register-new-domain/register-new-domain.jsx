import React from "react"
import RegisterNewDomainWrapper from "./register-new-domain.style"
import DomainListWrapper from "./domain-list-wrapper"

function RegisterNewDomain() {
  return (
    <RegisterNewDomainWrapper>
      <div className="wrapper">
        <h2>Wanna get new domains that fits right for you?</h2>
        <p className="subtitle-text">
          Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin,
          lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis
          sem nibh id elit.
        </p>
        <div className="column-row">
          <div className="column column-6">
            <DomainListWrapper
              domainList={[".ninja", ".reviews", ".wiki", ".rentals"]}
            />
          
          </div>
         <div className="column column-6">
         <DomainListWrapper
              domainList={[".nyx", ".vegas", ".website", ".app"]}
            />
         </div>
        </div>
      </div>
    </RegisterNewDomainWrapper>
  )
}

export default RegisterNewDomain
