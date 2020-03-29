module.exports = {
  siteMetadata: {
    title: 'Bibo Hao',
    description: 'Ideas and thoughts of Bibo Hao',
    keywords: 'Bibo Hao, Peter Howe, 郝碧波',
  },
  pathPrefix: `/pages`,
  plugins: [
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Carbon Design Gatsby Theme',
        short_name: 'Gatsby Theme Carbon',
        start_url: '/',
        background_color: '#ffffff',
        theme_color: '#0062ff',
        display: 'browser',
      },
    },
    {
      resolve: 'gatsby-theme-carbon',
      options: {
        isSearchEnabled: true,
        iconPath: './src/images/avatar.jpg',
        repository: {
          baseUrl: 'https://github.com/haobibo/haobibo.github.io',
          branch: 'src',
          subDirectory: '',
        },
      },
    },
  ],
};
