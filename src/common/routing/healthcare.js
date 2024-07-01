const path = '../../container/healthcare/pages';
const healthcareRoutes = [
    {
      path: "/",
      component: require.resolve(`${path}/home/index.jsx`),
    },
    {
      path: "/about-us",
      component: require.resolve(
        `${path}/about-page/about-page.jsx`
      ),
    },
    {
      path: "/blog-item",
      component: require.resolve(
        `${path}/blog-detail/blog-detail.jsx`
      ),
    },
    {
      path: "/contact-page",
      component: require.resolve(
        `${path}/contact-page/contact-page.jsx`
      ),
    },
   
  ]
  