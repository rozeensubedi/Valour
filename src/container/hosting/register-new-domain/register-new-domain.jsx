import React from "react"
import RegisterNewDomainWrapper from "./register-new-domain.style"
import DomainListWrapper from "./domain-list-wrapper"

function RegisterNewDomain() {
  return (
    <RegisterNewDomainWrapper>
      <div className="site-section site-domain-section">
        <div className="wrapper">
          <header className="section-header text-center mb-50">
            <h2 className="site-title site-title-big">
              Wanna get new domains that fits right for you?
            </h2>
            <p>
              Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin,
              lorem quisipsum, nec sagittis sem nibh id elit.
            </p>
          </header>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <DomainListWrapper
                domainList={[".ninja", ".reviews", ".wiki", ".rentals"]}
              />
            </div>
            <div className="column column-6 column-sm-12">
              <DomainListWrapper
                domainList={[".nyx", ".vegas", ".website", ".app"]}
              />
            </div>
          </div>
        </div>
      </div>
    </RegisterNewDomainWrapper>
  )
}

export default RegisterNewDomain
