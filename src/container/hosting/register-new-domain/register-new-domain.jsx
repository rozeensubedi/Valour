import React from "react"
import RegisterNewDomainWrapper from "./register-new-domain.style"
import DomainListWrapper from "./domain-list/domain-list-wrapper"

function RegisterNewDomain({domainListOne, domainListTwo}) {
    return (
        <RegisterNewDomainWrapper className="site-section site-domain-section">

            <div className="wrapper">
                <header className="section-header section-header-center">
                    <h2 className="site-title site-title-big">
                    Looking to secure the ideal domain for your brand? 
                    </h2>
                    <div className="section-subtitle">
                    Explore customized domain options that perfectly align with your vision and goals.
                    </div>
                </header>
            </div>
            <div className="wrapper">
                <div className="column-row">
                    <div className="column column-6 column-sm-12 mb-sm-30">
                        <DomainListWrapper
                            domainList={domainListOne}
                        />
                    </div>
                    <div className="column column-6 column-sm-12">
                        <DomainListWrapper
                            domainList={domainListTwo}
                        />
                    </div>
                </div>
            </div>

        </RegisterNewDomainWrapper>
    )
}

export default RegisterNewDomain
