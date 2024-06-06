import styled from "styled-components"

export const FeaturedStyle = styled.div`
  width: 100%;
  .featured-icons img {
    width: 9rem;
    height: 9rem;
    padding: 1rem;
    object-fit: cover;
  }
  .featured-icons {
    position: relative;
    display: inline-block;
  }
  .featured-icons:before {
    content: "";
    width: 100%;
    height: 100%;
    background: var(--site-primary-color);
    position: absolute;
    top: 0px;
    left: 0px;
    border-radius: 50%;
    z-index: -1;
    transition: 400ms ease-in-out;
  }
  .featured-icons:after {
    content: "";
    width: 100%;
    height: 100%;
    background: #ffdfd3;
    position: absolute;
    top: 5px;
    left: 5px;
    border-radius: 50%;
    z-index: -2;
    transition: 400ms ease-in-out;
  }
  .featured-content-info {
    padding: 4rem;
    position: relative;
    z-index: 1;
    background-color: #fff;
    border-radius: 1.5rem;
    margin-bottom: 3rem;
    box-shadow: 0 0 2rem rgba(0, 0, 0, 0.1);
  }
  .featured-right-content {
    position: relative;
    width:100%
  }
  .featured-right-content img {
    height: 81.5rem;
    border-radius: 1.5rem;
    position: relative;
  }
  .featured-button{
  display: inline-block;
  position: absolute;
  bottom: 0;
  left: 25%;
  padding: 10px 10px 0px 10px;
  background: #e3ebff;
  border-radius: 12px 12px 0 0;}
}
.site-section.site-featured-section{
  background-color: #e3ebff;
  padding-top: 10rem;
}
.client-info{
  position: absolute;
  top: 0;
  left: 0;
  padding: 50px 40px;
  color: #fff;
}
`
