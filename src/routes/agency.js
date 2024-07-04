// This is the routes for agencyRoutes

const path = "../container/agency/pages";

const agencyRoutes = [
    {
        path: '/',
        component: require.resolve(`${path}/home/index.jsx`),
    },
   

]

module.exports = {agencyRoutes}