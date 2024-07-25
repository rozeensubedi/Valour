//create and import routes here from ./src/routes/

const { healthCareRoutes } = require("./src/routes/healthcare")
const { hostingRoutes } = require("./src/routes/hosting")
const { agencyRoutes } = require("./src/routes/agency")
const { hotelRoutes } = require("./src/routes/hotel")

const path = require("path")

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions
  let route = hostingRoutes

  const result = await graphql(`
    query MyQuery {
      site {
        siteMetadata {
          author
          description
          siteUrl
          title
        }
      }
    }
  `);
  if (result.errors) {
    throw result.errors;
  }
  const siteMetadata = result.data.site.siteMetadata;
  route.forEach(({ path, component }) => {
    createPage({
      path: path,
      component: component,
      context: {siteMetadata}
    })
  })
  createPage({
    path: route[0].path,
    component: route[0].component, // Placeholder or redirect component
    context: {siteMetadata}
  })

  // this code handles the undefined routes.
  createPage({
    path: "/404",
    component: path.resolve("./src/pages/404.js"), // Placeholder or redirect component
  })
}

// Do not delete this code part as it handles undefined routes.
exports.onCreatePage = ({ page, actions }) => {
  const { createPage, deletePage } = actions

  // Check if the page is the 404 page
  if (page.path.match(/^\/404\/$/)) {
    deletePage(page)

    // Create a new page with matchPath to handle all undefined routes
    createPage({
      ...page,
      matchPath: "/*",
    })
  }
}
