import React from 'react'
import {SEO} from '../common/components/seo';
import {useSiteMetadata} from "../common/components/use-site-metadata";

function Head() {
  const { title, description, siteUrl } = useSiteMetadata(); // Fetch site metadata

  return (
    <SEO
    title={title}
    description={description}
    pathname="/" // Set the correct pathname as needed
  />  )
}

export default Head