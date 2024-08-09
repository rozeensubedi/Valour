// This is the routes for charityRoutes

const path = "../container/charity/pages";

const charityRoutes = [
    {
        path: '/',
        component: require.resolve(`${path}/home/index.jsx`),
    },
   

]

module.exports = {charityRoutes}