const { healthCareRoutes } = require("./src/routes/healthcare")
const { hostingRoutes } = require("./src/routes/hosting")
const { agencyRoutes } = require("./src/routes/agency")

exports.createPages = ({ actions }) => {
  const { createPage } = actions
  let route = healthCareRoutes

  route.forEach(({ path, component }) => {
    createPage({
      path: path,
      component: component,
    })
  })
  console.log(route)
  createPage({
    path: route[0].path,
    component: route[0].component, // Placeholder or redirect component
    context: {},
  })
}
