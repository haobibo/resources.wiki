import React from 'react';
import { HomepageBanner, HomepageCallout } from 'gatsby-theme-carbon';
import HomepageTemplate from 'gatsby-theme-carbon/src/templates/Homepage';
import { calloutLink } from './Homepage.module.scss';

import Index from '../../images/index.jpg';

const BannerText = () => <h1>Meet Bibo Hao</h1>;

const FirstLeftText = () => <p>Challanger →</p>;

const FirstRightText = () => (
  <p>
    Dare to challange hard problems.
    <a
      className={calloutLink}
      href="#"
      target="_blank"
      rel="noopener noreferrer"
    >
      more notes to come soon ...
    </a>
  </p>
);

const SecondLeftText = () => <p>Contact Bibo</p>;

const SecondRightText = () => (
  <p>
   Contact Info
    <a
      className={calloutLink}
      href="/notes"
    >
      Coming soon →
    </a>
  </p>
);



const customProps = {
  Banner: <HomepageBanner renderText={BannerText} image={Index} />,
  FirstCallout: (
    <HomepageCallout
      backgroundColor="#061f80"
      color="white"
      leftText={FirstLeftText}
      rightText={FirstRightText}
    />
  ),
  SecondCallout: (
    <HomepageCallout
      leftText={SecondLeftText}
      rightText={SecondRightText}
      color="white"
      backgroundColor="#030303"
    />
  ),
};

// spreading the original props gives us props.children (mdx content)
function ShadowedHomepage(props) {
  return <HomepageTemplate {...props} {...customProps} />;
}

export default ShadowedHomepage;
