import styled from "styled-components"

export const TeamStyle = styled.div`
  .site-section.site-team-section {
    padding: 10rem 0;
    background-color: #f6f6f6;
  }
  .site-team-section .column-row:last-child {
    flex-wrap: nowrap;
  }
  .site-team-section .column-row {
    align-items: center;
  }
  .site-team-section .column-6 p {
    padding: 0 5rem;
  }
  .icon-shape {
    background-color: transparent;
    background-image: linear-gradient(180deg, #d5d5d540 0%, #d5d5d540 100%);
    background-size: 0%;
  }
  .icon-shape:before {
    content: "";
    top: 50%;
    right: 66%;
    width: 10em;
    height: 10em;
    position: absolute;
    transform: translate(-50%, -50%);
    background: inherit;
    border-radius: 50%;
    z-index: 0;
    background-size: 100%;
  }
  .expandable-image {
    height: 55rem;
    flex: 1;
    overflow: hidden;
    width: 100%;
    margin-right: 2rem;
    transition: 0.8s cubic-bezier(0.29, 0, 0.2, 1);
    background-position: center center;
    background-repeat: no-repeat;
    background-size: cover;
    position: relative;
  }
  .expanded-image {
    flex: 2;
  }
  .team-person-name {
    position: absolute;
    bottom: 10rem;
    left: -14.2rem;
    padding: 0 4rem 1rem 4rem;
    background-color: #f6f6f6;
    transform: rotate(-90deg);
    z-index: 2;
  }
  .expandable-image::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
    display: block;
    background-color: rgba(0, 0, 0, 0.55);
  }
  .team-content-detail {
    position: absolute;
    bottom: -50rem;
    left: 0;
    color: var(--site-alt-text-color);
    z-index: 2;
    background: transparent;
    vertical-align: baseline;
    transition: 0.5s cubic-bezier(0.7, 0, 0.3, 1);
    opacity: 1;
    padding: 0 clamp(0.625rem, 0.1923rem + 1.9231vw, 2.5rem);
    margin: 0 0 10px;
  }
  .expanded-image-content {
    bottom: 3rem;
    left: 7rem;
  }

  .team-social-links .social-links-icons,
  .team-social-links {
    display: flex;
  }
  .team-social-links .social-links-icons {
    gap: 1rem;
    position: absolute;
    bottom: 0;
    z-index: 12;
  }
  .social-links-selected {
    bottom: 0;
    opacity: 1;
  }
  .social-links-icons span {
    background-color: var(--site-primary-color);
    width: 4rem;
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }
  .team-social-links {
    height: 7rem;
    transition: all 1s ease;
  }
  .expandable-social-link {
    position: absolute;
    bottom: 0;
    background-color: var(--site-primary-color);
    width: 4rem;
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }
  .twp-social-share-icon {
    visibility: hidden;
    opacity: 0;
    cursor: pointer;
  }

  .team-social-share {
    display: flex;
    position: relative;
    flex-wrap: wrap;
    height: 32px;
    cursor: pointer;
  }
  .team-social-share:before{
    position: absolute;
    left: 10px;
    bottom: 10px;
    background: #000;
    width: 3.2rem;
    border-radius: 100%;
    content: "";
    background-image: url(data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%23fff' d='M5 7c2.761 0 5 2.239 5 5s-2.239 5-5 5-5-2.239-5-5 2.239-5 5-5zm11.122 12.065c-.073.301-.122.611-.122.935 0 2.209 1.791 4 4 4s4-1.791 4-4-1.791-4-4-4c-1.165 0-2.204.506-2.935 1.301l-5.488-2.927c-.230.636-.549 1.229-.943 1.764l5.488 2.927zm7.878-15.065c0-2.209-1.791-4-4-4s-4 1.791-4 4c0 .324.049.634.122.935l-5.488 2.927c.395.535.713 1.127.943 1.764l5.488-2.927c.731.795 1.77 1.301 2.935 1.301 2.209 0 4-1.791 4-4z'/%3E%3C/svg%3E);
    background-size: 16px;
    background-position: center;
    background-repeat: no-repeat;
    height: 32px;
    width: 32px;
    -webkit-transition: all 0.3s linear;
    -moz-transition: all 0.3s linear;
    -ms-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
}
.team-social-share .team-social-share-icon {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    display: block;
    visibility: hidden;
    padding-top: 2px;
    padding-bottom: 2px;
    text-align: center;
    opacity: 0;
    -webkit-transition: all 0.3s linear;
    -moz-transition: all 0.3s linear;
    -ms-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
    -webkit-transition-delay: 0s;
    transition-delay: 0s;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
}
  .twp-social-share:hover .twp-social-share-icon {
    visibility: visible;
    opacity: 1;
    pointer-events: auto;
  }
  .twp-social-share .twp-social-share-icon:nth-child(1) {
    -webkit-transform: translate3d(50px, 0, 0);
    -moz-transform: translate3d(50px, 0, 0);
    -ms-transform: translate3d(50px, 0, 0);
    -o-transform: translate3d(50px, 0, 0);
    transform: translate3d(50px, 0, 0);
  }

  .twp-social-share:hover .twp-social-share-icon:nth-child(1) {
    -webkit-transition: all 0.3s linear;
    -moz-transition: all 0.3s linear;
    -ms-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
  }

  .twp-social-share .twp-social-share-icon:nth-child(2) {
    z-index: 2;
    -webkit-transform: translate3d(30px, 0, 0);
    -moz-transform: translate3d(30px, 0, 0);
    -ms-transform: translate3d(30px, 0, 0);
    -o-transform: translate3d(30px, 0, 0);
    transform: translate3d(30px, 0, 0);
  }

  .twp-social-share:hover .twp-social-share-icon:nth-child(2) {
    -webkit-transition: all 0.3s linear;
    -moz-transition: all 0.3s linear;
    -ms-transition: all 0.3s linear;
    -o-transition: all 0.3s linear;
    transition: all 0.3s linear;
    -webkit-transition-delay: 0.1s;
    transition-delay: 0.1s;
    -webkit-transform: translateX(50px);
    -moz-transform: translateX(50px);
    -ms-transform: translateX(50px);
    -o-transform: translateX(50px);
    transform: translateX(50px);
  }

  .twp-social-share .twp-social-share-icon:nth-child(3) {
    z-index: 3;
    -webkit-transform: translate3d(30px, 0, 0);
    -moz-transform: translate3d(30px, 0, 0);
    -ms-transform: translate3d(30px, 0, 0);
    -o-transform: translate3d(30px, 0, 0);
    transform: translate3d(30px, 0, 0);
  }

  .twp-social-share:hover .twp-social-share-icon:nth-child(3) {
    -webkit-transition-delay: 0.2s;
    transition-delay: 0.2s;
    -webkit-transform: translateX(50px);
    -moz-transform: translateX(50px);
    -ms-transform: translateX(50px);
    -o-transform: translateX(50px);
    transform: translateX(50px);
  }

  .twp-social-share .twp-social-share-icon:nth-child(4) {
    z-index: 4;
    -webkit-transform: translateY(30px);
    -moz-transform: translateY(30px);
    -ms-transform: translateY(30px);
    -o-transform: translateY(30px);
    transform: translateY(30px);
  }

  .twp-social-share:hover .twp-social-share-icon:nth-child(4) {
    -webkit-transition-delay: 0.3s;
    transition-delay: 0.3s;
    -webkit-transform: translateY(50px);
    -moz-transform: translateY(50px);
    -ms-transform: translateY(50px);
    -o-transform: translateY(50px);
    transform: translateY(50px);
  }
  .twp-social-share .twp-share-icon-facebook span {
    background-color: #4267b2;
  }

  .twp-social-share .twp-share-icon-twitter span {
    background-color: #1da1f2;
  }

  .twp-social-share .twp-share-icon-linkedin span {
    background-color: #0e76a8;
  }

  .twp-social-share .twp-share-icon-pinterest span {
    background-color: #e60023;
  }

  .twp-social-share .twp-share-icon-reddit span {
    background-color: #ff4500;
  }

  .twp-social-share .twp-share-icon-telegram span {
    background-color: #0088cc;
  }

  .twp-social-share .twp-share-icon-whatsapp span {
    background-color: #25d366;
  }
`
