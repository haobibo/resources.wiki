import React from 'react';
import Footer from 'gatsby-theme-carbon/src/components/Footer';

import avatar from '../../images/avatar.jpg';

const Content = ({ buildTime }) => (
  <>
    <p>Site generated with <a href="https://github.com/carbon-design-system/gatsby-theme-carbon">Gatsby Carbon</a>.</p>
    <p>Last updated at {buildTime}.</p>
  </>
);

const links = {
  firstCol: [
    //{ href: 'https://www.ijcai20.org/', linkText: 'IJCAI 2020' },
  ],
  secondCol: [
    //{ href: 'https://research.ibm.com/labs/china/', linkText: 'IBM Research China' },    
  ],
};

const Avatar = () => (
 <img src={avatar} alt="avatar" style={{height: '20px', fill: 'balck', marginTop: '10px' }} ></img>
);

const CustomFooter = () => <Footer links={links} Content={Content} Logo={Avatar} />;

export default CustomFooter;
