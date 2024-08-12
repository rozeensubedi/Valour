import React from "react"
import TeamSectionWrapper from "./team.style"
import TeamCard from "./team-card/team-card"
import {IoShareSocialSharp} from "react-icons/io5"
function TeamSection({teamList}) {
    return (
        <TeamSectionWrapper className="site-section site-team-section">
            <div className="wrapper">
                <header className="section-header section-header-center">
                    <span className="sub-title">Dedicated experts driving your success.</span>
                    <h2 className="site-title site-title-big">
                        Meet the Talented Minds Behind Our Success
                    </h2>
                    <div className="section-subtitle">
                        Our skilled team delivers excellence, ensuring your online journey is seamless, successful, and
                        stress-free.
                    </div>
                </header>
            </div>
            <div className="wrapper">
                <div className="column-row">
                    {teamList.map(({image, altImage, name, designation, socialLinks}, index) => {
                        return (
                            <TeamCard
                                key={`teamList${index}`}
                                itemClass="column column-3 column-md-6 column-sm-6 column-xs-12 mb-sm-30"
                                contentWrapperClass="team-section-content"
                                imageWrapperClass="team-section-image"
                                image={image}
                                altImage={altImage}
                                detailWrapperClass="team-section-detail"
                                infoWrapperClass="team-name-info"
                                nameClass="site-title site-title-noraml"
                                name={name}
                                designation={designation}
                                iconWrapperClass="team-share-icon"
                                sharePlaceholderIcon={
                                    <IoShareSocialSharp size={20} color="#fff"/>
                                }
                                socialLinks={socialLinks}
                            />
                        )
                    })}
                </div>
            </div>
        </TeamSectionWrapper>
    )
}

export default TeamSection
