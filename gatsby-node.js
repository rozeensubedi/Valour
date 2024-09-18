//create and import routes here from ./src/routes/

const { healthCareRoutes } = require("./src/routes/healthcare")
const { hostingRoutes } = require("./src/routes/hosting")
const { agencyRoutes } = require("./src/routes/agency")
const { hotelRoutes } = require("./src/routes/hotel")
const { travelRoutes } = require("./src/routes/travel")
const { cryptoRoutes } = require("./src/routes/crypto")
const { charityRoutes } = require("./src/routes/charity")
const { portfolioRoutes } = require("./src/routes/portfolio")

const path = require("path")

exports.createPages = async ({ actions, graphql }) => {
  const { createPage } = actions

  let route = healthCareRoutes

  const result = await graphql(`
    query HNHBlogInfo {
      allHealthcareJson {
        edges {
          node {
            healthcareBlogs {
              animationAttribute
              author
              content
              date
              description
              link
              tags
              title
              image {
                publicURL
              }
            }
          }
        }
      }
      allHostingJson {
        edges {
          node {
            hostingBlogItems {
              buttonText
              cat
              commentsCount
              content
              link
              publishedAt
              title
              image {
                publicURL
              }
            }
          }
        }
      }
    }
  `)

  const { hostingBlogItems } = result.data.allHostingJson.edges[0].node
  const { healthcareBlogs } = result.data.allHealthcareJson.edges[0].node

  if (route == hostingRoutes) {
    route.forEach(({ path, component }) => {
      hostingBlogItems.forEach((blogItem, index) => {
        if (path === "/blog-item") {
          createPage({
            path: `${path}-${index + 1}`,
            component: component,
            context: {
              blogItem: blogItem,
            },
          })
        } else {
          createPage({
            path: path,
            component: component, // Placeholder or redirect component
          })
        }
      })
    })
  } else if (route == healthCareRoutes) {
    route.forEach(({ path, component }) => {
      healthcareBlogs.forEach((blogItem, index) => {
        if (path === "/blog-item") {
          createPage({
            path: `${path}-${index + 1}`,
            component: component,
            context: {
              blogItem: blogItem,
            },
          })
        } else {
          createPage({
            path: path,
            component: component, // Placeholder or redirect component
          })
        }
      })
    })
  } else {
    route.forEach(({ path, component }) => {
      createPage({
        path: path,
        component: component, // Placeholder or redirect component
      })
    })
  }

  createPage({
    path: route[0].path,
    component: route[0].component, // Placeholder or redirect component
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
