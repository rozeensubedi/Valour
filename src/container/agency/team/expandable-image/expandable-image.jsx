import React from "react";
import { IoAddOutline } from "react-icons/io5";
import { socialIcons } from "../../../../common/data/social-icons";

function ExpandableImage({ image, isExpanded, content, links, name }) {

  const imageSource = image.childImageSharp.gatsbyImageData.images.fallback.src;

  const changeExpandSetting = div => {
    const preSelected = document.querySelector(".expanded-image");
    if (preSelected) {
      preSelected.classList.remove("expanded-image");
      let preSelectedChildContent = preSelected.querySelector(".expanded-image-content");
      if (preSelectedChildContent) {
        preSelectedChildContent.classList.remove("expanded-image-content");
      }
    }
    if (div.classList.contains("expandable-image")) {
      div.classList.add("expanded-image");
      let expandedImageContent = div.querySelector(".expandable-image-content");
      if (expandedImageContent) {
        expandedImageContent.classList.add("expanded-image-content");
      }
    }
  }

  return (
    <div
      onMouseEnter={e => {
        e.preventDefault();
        changeExpandSetting(e.currentTarget);
      }}
      onFocus={e => {
        e.preventDefault();
        changeExpandSetting(e.currentTarget);
      }}
      onMouseLeave={e => {
        e.preventDefault();
        changeExpandSetting(e.currentTarget);
      }}
      onBlur={e => {
        e.preventDefault();
        changeExpandSetting(e.currentTarget);
      }}
      className={`expandable-image ${isExpanded ? "expanded-image" : ""}`}
      style={{
        backgroundImage: `url(${imageSource})`,
      }}
      role="button"
      aria-expanded={isExpanded}
      aria-label={`Image of ${name}`}
      tabIndex="0"
    >
      <div
        className={`team-content-detail expandable-image-content ${isExpanded ? "expanded-image-content" : ""}`}
      >
        <p>{content}</p>
        <div className="team-social-links">
          <div className="team-social-share">
            {links &&
              links.map(({ link, text }, idx) => {
                let Icon = socialIcons[text.toLowerCase()];
                return (
                  <a
                    key={`links${idx}`}
                    href={link}
                    className={`team-social-share-icon team-share-icon-${text.toLowerCase()}`}
                    aria-label={`${text} icon`} // Fixed aria-label
                  >
                    <span>{<Icon />}</span>
                  </a>
                );
              })}
            <div className="share-icons reset-list-style">
              <IoAddOutline size={30} />
            </div>
          </div>
        </div>
      </div>
      <div className="team-person-name">
        <h3 className="site-title site-title-small">{name}</h3>
      </div>
    </div>
  );
}

export default ExpandableImage;


























