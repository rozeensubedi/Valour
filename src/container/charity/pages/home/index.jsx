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
import data from '../../../../common/data/charity';

function Index() {
  return (
    <>
    <CharityGlobalStyle/>
    <Banner banner={data.banner}/>
    <Header navList={data.navList}/>
    <About/>
    <OurService services={data.services}/>
    <PopularCauses popularCauses={data.popularCauses}/>
    <Counter counter={data.counter}/>
    <DonateNow/>
    <Team teamList={data.teamList}/>
    <Testimonial testimonials={data.testimonials}/>
    <CostCalculator/>
    <Faq  faqs={data.faqs}/>
    <Newsletter/>
    <LatestBlog blogs={data.blogs}/>
    <Footer footerList={data.footerList}/>
    </>
  )
}

export default Index