//create and import routes here from ./src/routes/

// const {healthCareRoutes} = require("./src/routes/healthcare")
const {hostingRoutes} = require("./src/routes/hosting") 
const {agencyRoutes} = require("./src/routes/agency");

const path = require('path');

exports.createPages = ({ actions }) => {

  const { createPage } = actions
// assign your created route to the route variable
  let route = agencyRoutes;


  route.forEach(({ path, component }) => {
    createPage({
      path: path,
      component: component,
    })
  })
  createPage({
    path: route[0].path,
    component: route[0].component, // Placeholder or redirect component
    context: {},
  });

  // this code handles the undefined routes.
  createPage({
    path: "/404",
    component: path.resolve('./src/pages/404.js'), // Placeholder or redirect component
  });
 

}


// Do not delete this code part as it handles undefined routes. 
exports.onCreatePage = ({ page, actions }) => {
  const { createPage, deletePage } = actions;

  // Check if the page is the 404 page
  if (page.path.match(/^\/404\/$/)) {
    deletePage(page);

    // Create a new page with matchPath to handle all undefined routes
    createPage({
      ...page,
      matchPath: '/*',
    });
  }
};

