import styled from "styled-components"

const TeamSectionWrapper = styled.section`
  padding-top: 100px;
  padding-bottom: 50px;
  text-align: center;
  .team-semi-title {
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 1.4px;
    color: #5d5d5d;
    font-weight: 500;
    margin: 0 0 7px;
    position: relative;
  }
  .team-semi-title::before {
    position: relative;
    content: "";
    width: 7px;
    height: 7px;
    display: block;
    background-color: #f5900d;
    border-radius: 50%;
    margin-bottom: 16px;
    text-align: center;
    margin: auto;
  }
  .team-title {
    font-size: 50px;
    letter-spacing: -2px;
    margin: 0;
    color: #333;
    font-weight: 800;
    line-height: 1.2;
  }
  .card-containers {
    margin-top: 50px;
    row-gap: 30px;
  }
  .card-container-image {
    object-fit: cover;
  }
  .card-container {
    position: relative;
    z-index: 10000;
  }
  .card-content {
    background-color: white;
    position: absolute;
    bottom: 0;
    right: 20px;
    border-top-right-radius: 10px;
    width: 93%;
    padding-top: 13px;
    z-index: 11;
  }
  .card-content > .column-row {
    align-items: center;
  }
  .card-container::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: -1;
    border: 1px solid #1a1a1a;
    transition: all 0.4s linear;
  }
  .card-container:hover::after {
    top: -23px;
    left: 18px;
  }
  img {
    z-index: 11;
  }
  .share-icon-wrapper {
    background-color: #333;
    padding: 10px 5px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    position: relative;
  }
  .share-icon-wrapper .share-icons {
    position: absolute;
    top: -120px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background-color: white;
    padding: 5px 10px;
    transform: scale(0);
    transition: all 0.4s linear;
    transform-origin: bottom center;
    -webkit-transition-delay: 300ms;
    -moz-transition-delay: 300ms;
    -ms-transition-delay: 300ms;
    -o-transition-delay: 300ms;
    transition-delay: 300ms;
  }
    .share-icon-wrapper:hover{
    background-color: var(--site-primary-color);
    }
  .share-icon-wrapper:hover .share-icons {
    transform: scale(1);
  }
`

export default TeamSectionWrapper
