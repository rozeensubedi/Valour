// This page has all the healthcare-routes, add , remove and edit as necessary

const path = '../container/healthcare/pages';

const healthCareRoutes = [
    {
        path: "/",
        component: require.resolve(`${path}/home/index.jsx`),
      },
    {   
        path: "/about",
        component: require.resolve(`${path}/about-page/about-page.jsx`),
      },
    {
        path: "/blog-item",
        component: require.resolve(`${path}/blog-detail/blog-detail.jsx`),
      },
    {
        path: "/blog-list",
        component: require.resolve(`${path}/blog-list/blog-list.jsx`),
      },
    {
        path: "/blogs",
        component: require.resolve(`${path}/blog-list/blog-list.jsx`),
      },
    {
        path: "/contact",
        component: require.resolve(`${path}/contact-page/contact-page.jsx`),
      },
    {
        path: "/service",
        component: require.resolve(`${path}/service-page/service-page.jsx`),
      },
    
];

module.exports= {healthCareRoutes}