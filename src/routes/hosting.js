// This path specifies all the routes for hosting. Add , remove or edit as necessary

const path = '../container/hosting/pages';

 const hostingRoutes = [
  {
    path: "/",
    component: require.resolve(`${path}/home/index.jsx`),
  },
  {
    path: "/about-us",
    component: require.resolve(
     `${path}/about-us/about-us.jsx`
    ),
  },
  {
    path: "/contact-us",
    component: require.resolve(
      `${path}/contact-page/contact-page.jsx`
    ),
  },
  {
    path: "/domain",
    component: require.resolve(
     `${path}/domain/domain.jsx`
    ),
  },
  {
    path: "faq",
    component: require.resolve(
      `${path}/faq-page/faq-page.jsx`
    ),
  },
  {
    path: "/cloud-hosting",
    component: require.resolve(
      `${path}/hosting/cloud-hosting/cloud-hosting.jsx`
    ),
  },
  {
    path: "/dedicated-hosting",
    component: require.resolve(
    `${path}/hosting/dedicated-hosting/dedicated-hosting.jsx`
    ),
  },
  {
    path: "/reseller-hosting",
    component: require.resolve(
      `${path}/hosting/reseller-hosting/reseller-hosting.jsx`
    ),
  },
  {
    path: "/shared-hosting",
    component: require.resolve(
      `${path}/hosting/shared-hosting/shared-hosting.jsx`
    ),
  },
  {
    path: "/vps-hosting",
    component: require.resolve(
      `${path}/hosting/vps-hosting/vps-hosting.jsx`
    ),
  },
  {
    path: "/wordpress-hosting",
    component: require.resolve(
      `${path}/hosting/wordpress-hosting/wordpress-hosting.jsx`
    ),
  },
  {
    path: "/support",
    component: require.resolve(
      `${path}/support/support.jsx`
    ),
  },
  {
    path: "/blog-item",
    component: require.resolve(
      `${path}/blog-page/blog-page.jsx`
    ),
  },
 
]

module.exports={hostingRoutes}