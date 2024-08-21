import React from "react"
import {ClientWrapper} from "./client.style"

function Clients({clients}) {
    return (
        <ClientWrapper>
            <div className="site-section site-partner-section">
                <div className="wrapper">
                    <div className="column-row">
                        <div className="column column-4 column-sm-12 mb-sm-50">
                            <header className="section-header">
                                <span className="sub-title">Our Client</span>
                                <h3 className="site-title site-title-big">Modern Experience With Brands</h3>
                            </header>
                        </div>
                        <div className="column column-8 column-sm-12">
                            <div className="site-partner-logos">
                                {clients.map((client, idx) => {
                                    return (
                                        <div key={`clients${idx}`} className="partner-logo">
                                            <img src={client.img} alt={`Logo of ${client.name}`} loading="lazy"/>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ClientWrapper>
    )
}

export default Clients
