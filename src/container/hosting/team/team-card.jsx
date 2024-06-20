import React from "react"


function TeamCard({
  itemClass,
  contentWrapperClass,
  imageWrapperClass,
  image,
  altImage,
  detailWrapperClass,
  infoWrapperClass,
  nameClass, 
  name,
  designation,
  iconWrapperClass,
  sharePlaceholderIcon,
  socialLinks
}) {
  console.log(socialLinks);
  return (
    <div className={itemClass}>
      <div className={contentWrapperClass}>
        <div className={imageWrapperClass}>
          <img src={image} alt={altImage} />
        </div>
        <div className={detailWrapperClass}>
          <div className={infoWrapperClass}>
            <h3 className={nameClass}>{name}</h3>
            <span>{designation}</span>
          </div>
          <div className={iconWrapperClass}>
            {sharePlaceholderIcon}
            <div className="share-icons">
              <ul>
              
                {/* {socialLinks.length > 0 && socialLinks.map(({link, name}, index)=>{
                  return <li key={index}>
                  <a href={link}>{name}</a>
                </li>
                })} */}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamCard
