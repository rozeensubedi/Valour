const {healthCareRoutes} = require("./src/routes/healthcare")
const {hostingRoutes} = require("./src/routes/hosting")

exports.createPages = ({ actions }) => {
  const { createPage } = actions
  let route = hostingRoutes;

  route.forEach(({ path, component }) => {
    createPage({
      path: path,
      component: component,
    })
  })
}
