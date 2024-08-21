import React from 'react'
import SocialIconStyle from './social-icon.style'

function SocialIconComponent({ariaLabel, href, icon}) {
  return (
   <SocialIconStyle aria-label={ariaLabel} href={href}>
    {icon}
   </SocialIconStyle>
  )
}

export default SocialIconComponent