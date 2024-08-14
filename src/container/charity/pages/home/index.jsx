import React from 'react';
import Newsletter from '../../newsletter/newsletter';
import "../../../../common/assets/css/index.css";
import CharityGlobalStyle from '../../charity.style';
import Banner from '../../banner/banner';
import About from '../../about/about';
import Team from '../../team/team';
import Testimonial from '../../testimonial/testimonial';
import DonateNow from '../../donate-now/donate-now';
import PopularCauses from '../../popular-causes/popular-causes';
import Counter from '../../counter/counter';
import Footer from '../../footer/footer';
import CostCalculator from '../../cost-calculator/cost-calculator';
import LatestBlog from '../../latest-blog/latest-blog';
import OurService from '../../our-services/our-service';
import Faq from '../../faq/faq';
import Header from '../../header/header';

function Index() {
  return (
    <>
    <CharityGlobalStyle/>
    <Banner/>
    <Header/>
    <About/>
    <OurService/>
    <PopularCauses/>
    <Counter/>
    <DonateNow/>
    <Team/>
    <Testimonial/>
    <CostCalculator/>
    <Faq/>
    <Newsletter/>
    <LatestBlog/>
    <Footer/>
    </>
  )
}

export default Index