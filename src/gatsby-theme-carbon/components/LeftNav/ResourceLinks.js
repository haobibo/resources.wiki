import React from 'react';
import ResourceLinks from 'gatsby-theme-carbon/src/components/LeftNav/ResourceLinks';

const links = [
  {
    title: 'LinkedIn',
    href: 'https://linkedin.com/in/haobibo',
  },{
    title: 'Github',
    href: 'https://github.com/haobibo',
  },{
    title: 'CodeInsight',
    href: 'https://sourcerer.io/haobibo',
  },{
    title: 'Publication (Google Scholar)',
    href: 'http://bit.do/haobibo',
  },{
    title: 'Medium (No blogs yet)',
    href: 'https://medium.com/@haobibo',
  }
];

// shouldOpenNewTabs: true if outbound links should open in a new tab
const CustomResources = () => <ResourceLinks shouldOpenNewTabs links={links} />;

export default CustomResources;
