// This is the routes for agencyRoutes

const path = "../container/portfolio/pages";

const portfolioRoutes = [
    {
        path: '/',
        component: require.resolve(`${path}/home/index.jsx`),
    },
   

]

module.exports = {portfolioRoutes}