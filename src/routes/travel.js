// This is the routes for travelRoutes

const path = "../container/travel/pages";

const travelRoutes = [
    {
        path: '/',
        component: require.resolve(`${path}/home/index.jsx`),
    },
   

]

module.exports = {travelRoutes}