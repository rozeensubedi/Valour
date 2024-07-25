import React from "react";
import { Helmet } from "react-helmet";
import { graphql, useStaticQuery } from 'gatsby';

export const Seo = () => {
  const lang = "en";
  
  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          author
        }
      }
    }
  `);
  const {siteMetadata} = data.site;
  console.log(siteMetadata);
  
  const metaTags = [
    {
      name: "description",
      content: siteMetadata.description,
    },
    {
      property: "og:title",
      content: siteMetadata.title,
    },
    {
      property: "og:description",
      content: siteMetadata.description,
    },
    {
      property: "og:type",
      content: "website",
    },
  
  ]

  return (
    <Helmet
      htmlAttributes={{
        lang,
      }}
      title={siteMetadata.title}
      titleTemplate={`%s | ${siteMetadata.author}`}
      meta={metaTags}
    />
  );
};
