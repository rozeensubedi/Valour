import styled from "styled-components"
import Pattern from '../../../common/assets/images/pattern-1.png';

export const WhyUsStyledWrapper = styled.div`
#why-choose-us{
    display: flex;
    padding: 20px 40px;
    gap:20px;
    align-items: center;
}
#why-choose-us > div{
    // width: 50%;
}
#why-choose-us h2{
margin-bottom: 50px;
}
#why-choose-us .semi-title{
    position: relative;
    display: inline-block;
    margin-top: 0px;
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 3.3px;
    padding-left: 25px;
    font-size: 14px;
    font-weight: 600;
    line-height: 30px;
    font-family: "Roboto", sans-serif;
    color: #ff6809;
}
#why-choose-us .semi-title::before{
position: absolute;
left: 0;
top: -1.7px;
content: ":::";
color:#ff6809;
}
#why-choose-us h2{
    position: relative;
    font-size: 48px;
    color: #000;
    font-family: "Poppins", sans-serif;
    font-weight: 700;
    line-height: 54px;
    letter-spacing: 0.3px;
}
#why-choose-us .accordian-list{
    position: relative;
}
#why-choose-us .accordian-list:active, #why-choose-us .accordian-list:focus{
    outline: none !important;
}
#why-choose-us .accordian-item{
    position: relative;
    background-color: #f7f7f7;
    margin-bottom: 20px;
    overflow: hidden;
}
#why-choose-us .accordian-item::before{
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
}
#why-choose-us .accordian-title{
    background-color: #f7f7f7;
    color:#ff6809;
    position: relativel
    font-size: 18px;
    font-weight: 600;
    cursor: pointer;
    padding: 20px;
    border: none;
    overflow: hidden;
    transition: all 300ms ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
#why-choose-us .accordian-title::before{
   content: "";
   position: absolute;
   top: 0;
   left: 0;
   width: 4px;
   height: 100%;
   background: -webkit-gradient(linear, left top, left bottom, from(#111), to(#ff6809));
    background: linear-gradient(#111, #ff6809);
}
#why-choose-us .accordian-content{
    display: flex;
    position: relative;
    padding: 0 38px 27px 22px;
    font-size: 16px;
    line-height: 30px;
    color: #808287;
    margin-bottom: 0;
    letter-spacing: -0.1px;
}
#why-choose-us .accordian-title-icon-wrapper{
   height: 54px;
   width: 54px;
    display: flex;
    justify-content: center;
    align-items:center;
    background-color: #fff;
    color: #333;
}
.why-choose-us-image-area{
    position: relative;
}
.why-choose-us-image-area span{
    position: absolute;
    top: 50%;
    left: -150px;
    transform: rotate(-90deg);
    font-size: 16px;
    letter-spacing: 0.15em;
    text-align: center;
    color: #000;
    line-height: 25px;
    padding: 15px 40px;
    background-color: #fff;
    text-transform: uppercase;
    width: 295px;
    z-index: 4;
}

.why-choose-us-image-area figure::before{
    position: absolute;
    left: -35px;
    top: 25px;
    bottom: 25px;
    width: 36px;
    background-image: url(${Pattern});
    content: "";
    z-index: 1;
}
figure{
        width: 135%;
}

figure img{
    width: 100%;
    display: inline-block;
    max-width: 100%;
    height: auto;
    z-indexx:2;
}
`;