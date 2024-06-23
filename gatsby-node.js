
exports.createPages=({actions}) => {
  const {createPage} = actions;
  createPage({
    path: `/`,
    component: require.resolve(`./src/pages/hosting.js`),

  });
  createPage({
    path: '/about-us',
    component: require.resolve(`./src/container/hosting/pages/about-us/about-us.jsx`),
    
  })
  createPage({
    path: '/contact-us',
    component: require.resolve(`./src/container/hosting/pages/contact-page/contact-page.jsx`),

  })
  createPage({
    path: '/domain',
    component: require.resolve(`./src/container/hosting/pages/domain/domain.jsx`),

  })
  createPage({
    path: '/faq',
    component: require.resolve(`./src/container/hosting/pages/faq-page/faq-page.jsx`),

  })
  createPage({
    path: '/cloud-hosting',
    component: require.resolve(`./src/container/hosting/pages/hosting/cloud-hosting/cloud-hosting.jsx`),

  })
  createPage({
    path: '/dedicated-hosting',
    component: require.resolve(`./src/container/hosting/pages/hosting/dedicated-hosting/dedicated-hosting.jsx`),

  })
  createPage({
    path: '/reseller-hosting',
    component: require.resolve(`./src/container/hosting/pages/hosting/reseller-hosting/reseller-hosting.jsx`),

  })
  createPage({
    path: '/shared-hosting',
    component: require.resolve(`./src/container/hosting/pages/hosting/shared-hosting/shared-hosting.jsx`),

  })
  createPage({
    path: '/vps-hosting',
    component: require.resolve(`./src/container/hosting/pages/hosting/vps-hosting/vps-hosting.jsx`),

  })
  createPage({
    path: '/wordpress-hosting',
    component: require.resolve(`./src/container/hosting/pages/hosting/wordpress-hosting/wordpress-hosting.jsx`),

  })

}