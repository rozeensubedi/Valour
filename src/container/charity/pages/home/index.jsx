import React from 'react';
import Newsletter from '../../newsletter/newsletter';
import "../../../../common/assets/css/index.css";
import CharityGlobalStyle from '../../charity.style';
import Banner from '../../banner/banner';
import About from '../../about/about';
import DonateNow from '../../donate-now/donate-now';
import PopularCauses from '../../popular-causes/popular-causes';
import InfoBrief from '../../info-brief/info-brief';
import Footer from '../../footer/footer';
import CostCalculator from '../../cost-calculator/cost-calculator';

function Index() {
  return (
    <>
    <CharityGlobalStyle/>
    <Banner/>
    <About/>
    <Newsletter/>
    <DonateNow/>
    <PopularCauses/>
    <InfoBrief/>
    <CostCalculator/>
    <Footer/>
    </>
  )
}

export default Index