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

  let route = hostingRoutes

  const result = await graphql(`
  query hostingBlogItemQ {
  allHostingJson {
    edges {
      node {
        hostingBlogItemInfo {
          content
          title
        }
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
  `);

  const {hostingBlogItems, hostingBlogItemInfo} = result.data.allHostingJson.edges[0].node;



  route.forEach(({ path, component }) => {
    hostingBlogItems.forEach((blogItem, index)=>{
      if(path === "/blog-item"){
        createPage({
          path: `${path}/blog-${index}`,
          component: component,
          context: {
            blogItem: blogItem,
            itemInfo: hostingBlogItemInfo[index]
          },
        })
      }
    })
  })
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