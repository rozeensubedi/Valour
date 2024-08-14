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
  return (
    <div className={itemClass}>
      <div className={contentWrapperClass}>
        <div className={imageWrapperClass}>
          <img src={image} alt={altImage} loading="lazy"/>
        </div>
        <div className={detailWrapperClass}>
          <div className={infoWrapperClass}>
            <h3 className={nameClass}>{name}</h3>
            <span>{designation}</span>
          </div>
         
        </div>
      </div>
    </div>
  )
}

export default TeamCard
