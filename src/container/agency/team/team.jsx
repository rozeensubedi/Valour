import React from "react"
import {TeamStyle} from "./team.style"

import ExpandableImage from "./expandable-image/expandable-image"

function Team({expandableImages}) {
    return (
        <TeamStyle>
            <div className="site-section site-team-section">
                <div className="wrapper">
                    <div className="column-row mb-50">
                        <div className="column column-6 column-sm-12">
                            <header className="section-header">
                                <span className="sub-title">OUR BEST TEAM</span>
                                <h2 className="site-title site-title-big">
                                    Our Awesome Creative Best Team Members
                                </h2>
                            </header>
                        </div>
                        <div className="column column-6 column-sm-12">
                            <div className="section-subtitle">
                                Senectus egestas dui penatibus fames euismod tincidunt laoreet
                                magnis molestie montes Suscipit imperdiet cras, eros magna netus
                                rutrum taciti. Adipiscing nostra. Tellus mattis hac mattis
                                condimentum torquent metus. Adipiscing isEauctor nisi mattis
                                augue congue montes lorem habitasse augue arcu tortor.
                            </div>
                            <span className="icon-shape"></span>
                        </div>
                    </div>

                    <div className="team-panel">
                        {expandableImages.map(({image, isExpanded, content, links, name}, index) => {
                            return <ExpandableImage key={`expandableImages${index}`} name={name} image={image}
                                                    isExpanded={isExpanded} content={content} links={links}/>
                        })}
                    </div>

                </div>
            </div>
        </TeamStyle>
    )
}

export default Team
