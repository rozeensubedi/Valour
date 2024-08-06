import React, { Suspense, lazy } from "react";
import TravelStyle from "../../travel.style";
import Banner from "../../banner/banner";
import "../../../../common/assets/css/index.css";
import Header from "../../header/header";
import BookingSearch from "../../booking-search/booking-search";
import { data } from "../../../../common/data/travel/index";
import { Seo } from '../../../../common/components/seo';

const About = lazy(() => import("../../about/about"));
const Destination = lazy(() => import("../../top-destination/top-destination"));
const PopularTours = lazy(() => import("../../popular-tours/popular-tours"));
const NewsArticles = lazy(() => import("../../news-articles/news-articles"));
const DiscountArea = lazy(() => import("../../discount-area/discount-area"));
const SubscribeArea = lazy(() => import("../../subscribe-area/subscrible-area"));
const AppInfo = lazy(() => import("../../app-info/app-info"));
const ContactUs = lazy(() => import("../../contact-us/contact-us"));
const Testimonial = lazy(() => import("../../testimonial/testimonial"));
const PricingTable = lazy(() => import("../../pricing-table/pricing-table"));
const Footer = lazy(() => import("../../footer/footer"));

function Index() {
  return (
    <>
      <TravelStyle />
      <Seo/>
      <Header navLinks={data.navLinks} socialLinks={data.socialLinks} />
      <Banner bannerItems={data.bannerItems} />
      <BookingSearch />
      <Suspense fallback={<></>}>
        <About aboutItems={data.aboutItems} />
        <Destination topDestinations={data.topDestination} />
        <AppInfo />
        <DiscountArea />
        <PopularTours popularTours={data.popularTours} />
        <Testimonial testimonials={data.testimonials} />
        <PricingTable pricingTable={data.pricingTable} />
        <SubscribeArea />
        <NewsArticles blogs={data.blogs} />
        <ContactUs accordianList={data.accordians} />
        <Footer socialLinks={data.socialLinks} footerList={data.footerList} />
      </Suspense>
    </>
  );
}

export default Index;
