import React from 'react'

function ContactSpan({className, icon, content}) {
  return (
    <div className={className}>
    {icon}
    {content}
  </div>
  )
}

export default ContactSpan