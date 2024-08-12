import React from 'react';
import Newsletter from '../../newsletter/newsletter';
import "../../../../common/assets/css/index.css";
import CharityGlobalStyle from '../../charity.style';
import Banner from '../../banner/banner';
import About from '../../about/about';
import Team from '../../team/team';
import Testimonial from '../../testimonial/testimonial';
import LatestBlog from '../../latest-blog/latest-blog';

function Index() {
  return (
    <>
    <CharityGlobalStyle/>
    <Banner/>
    <About/>
    <Team/>
    <Testimonial/>
    <Newsletter/>
    <LatestBlog/>
    </>
  )
}

export default Index