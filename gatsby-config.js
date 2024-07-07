/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Valour | Multiple template Website`,
    description: `Valour Website templates `,
    author: ``,
    siteUrl: `https://gatsbystarterdefaultsource.gatsbyjs.io/`,
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/common/assets/images`,
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      // plugin addded for fonts
      resolve: `gatsby-plugin-google-fonts`,
      options: {
        fonts: [
          `Roboto\:300,400,500,600,700,800`, // Add Roboto font with specified weights
          `Poppins\:300,400,500,600,700,800,900,`, // Add Poppins font with specified weights
          // Add your custom font here similar to above fonts
        ],
        display: "swap",
      },
    },
    {
      //This plugin removes gatsby's default property of creating routes inside the page folder
      resolve: `gatsby-plugin-page-creator`,
      options: {
        path: `${__dirname}/src/pages`,
        ignoreIndex: true, // Ignore `index.js` files in the `src/pages/` directory
      },
    },
    {
      // This plugin is added because we are using styled-components for styling our components.
      resolve: `gatsby-plugin-styled-components`,
      options: {
        // Add any options here
      },
    },
  ],
}
