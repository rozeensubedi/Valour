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
  description,
}) {
  return (
    <div className={itemClass}>
      <div className={contentWrapperClass}>
        <div className={imageWrapperClass}>
          {/* <GatsbyImage image={image} alt={altImage}/> */}
          <img src={image.images.fallback.src} alt={altImage}/>
        </div>
        <div className={detailWrapperClass}>
          <div className={infoWrapperClass}>
            <h3 className={nameClass}>{name}</h3>
            <span>{designation}</span>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamCard
