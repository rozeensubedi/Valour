import React, {Suspense} from 'react'
import "../../../../common/assets/css/index.css";
import HotelStyle from "../../hotel.style"
import Header from "../../header/header"
import Banner from '../../banner/banner'
import { data } from '../../../../common/data/hotel/hotel';
import {Seo} from "../../../../common/components/seo";

const LazyAbout = React.lazy(() => import('../../about/about'));
const LazyEvents = React.lazy(() => import('../../events/events'));
const LazyCta = React.lazy(() => import('../../cta/cta'));
const LazyVideo = React.lazy(() => import('../../video/video'));
const LazyFollowOnInstagram = React.lazy(() => import('../../follow-on-instagram/follow-on-instagram'));
const LazyFooter = React.lazy(() => import('../../footer/footer'));
const LazyNewsLetter = React.lazy(() => import('../../newsletter/newsletter'));
const LazyTestimonials = React.lazy(() => import('../../testimonials/testimonial'))
const LazyRoomWrapper = React.lazy(() => import('../../room/room'));
const LazyServices = React.lazy(() => import('../../services/services'));

function Home() {
  return (
      <>
        <HotelStyle />
        <Seo/>
        <Header/>
        <Banner/>
        <Suspense fallback={<></>}>
        <LazyAbout/>
        <LazyRoomWrapper
        />
        <LazyCta />
        <LazyVideo/>
        <LazyServices/>
        <LazyEvents/>
        <LazyTestimonials />
        <LazyFollowOnInstagram />
        <LazyNewsLetter/>
        <LazyFooter />
        </Suspense>
      </>
  )
}

export default Home
