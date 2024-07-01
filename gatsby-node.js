const { healthCareRoutes } = require("./src/routes/healthcare")
const { hostingRoutes } = require("./src/routes/hosting")

exports.createPages = ({ actions }) => {
  const { createPage } = actions
  let route = healthCareRoutes

  route.forEach(({ path, component }) => {
    createPage({
      path: path,
      component: component,
    })
  })
  createPage({
    path: route[0].path,
    component: route[0].component,
  })
}


