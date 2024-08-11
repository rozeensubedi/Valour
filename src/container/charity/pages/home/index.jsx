import React from 'react';
import Newsletter from '../../newsletter/newsletter';
import "../../../../common/assets/css/index.css";
import CharityGlobalStyle from '../../charity.style';
import Banner from '../../banner/banner';
import About from '../../about/about';

function Index() {
  return (
    <>
    <CharityGlobalStyle/>
    <Banner/>
    <About/>
    <Newsletter/>
    </>
  )
}

export default Index