import React from "react"

function FooterInfo({socialLinks}) {
  console.log(socialLinks);
  return (
    <div className="column column-3 column-sm-6 column-xs-12 mb-30">
      <h1 className="site-title site-title-big">Doji</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur. Sed amet eget gravida nec totor
        sit amet consectetur. Sed amet eget gravida nec totor.
      </p>
      <ul className="social-links">
        {socialLinks && socialLinks.map(({icon, link},index)=>{
          return <li key={`footer-social-links-${index}`}><a aria-label={`Link to ${icon}`} href={link}>{icon} </a></li>
        })}
      </ul>
    </div>
  )
}

export default FooterInfo
