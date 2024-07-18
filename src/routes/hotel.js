// This is the routes for hotelRoutes

const path = "../container/hotel/pages";

const hotelRoutes = [
    {
        path: '/',
        component: require.resolve(`${path}/home/index.jsx`),
    },
   

]

module.exports = {hotelRoutes}