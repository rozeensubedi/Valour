import React from "react"
import RegisterNewDomainWrapper from "./register-new-domain.style"
import DomainListWrapper from "./domain-list/domain-list-wrapper"

function RegisterNewDomain({domainListOne, domainListTwo}) {
    return (
        <RegisterNewDomainWrapper className="site-section site-domain-section">

            <div className="wrapper">
                <header className="section-header text-center mb-50">
                    <h2 className="site-title site-title-big">
                        Wanna get new domains that fits right for you?
                    </h2>
                    <p>
                        Looking to secure the perfect domain for your brand? Discover new, tailored domain options that
                        align with your vision and goals.
                    </p>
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
