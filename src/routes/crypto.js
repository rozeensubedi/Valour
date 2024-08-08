// This is the routes for cryptoRoutes

const path = "../container/crypto/pages";

const cryptoRoutes = [
    {
        path: '/',
        component: require.resolve(`${path}/home/index.jsx`),
    },
   

]

module.exports = {cryptoRoutes}