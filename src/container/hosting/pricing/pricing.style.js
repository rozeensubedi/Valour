import styled from "styled-components"

const PricingStyleWrapper = styled.section`
padding-top: 80px;
text-align: center;


.pricing-type-selector-wrapper > button{
background-color: #fff ;
color: #333;
border-radius: 30px;
padding: 15px 30px;
margin: 0 10px;
border-color: #ECEEF0;
font-weight: 400;
font-size: 16px;
}
.pricing-package-wrapper{
border: 1px solid #B0B0B0;
border-radius: 24px;
position: relative;
}
.pricing-package-wrapper-lite:hover{
  border: 1px solid #333;
}
.pricing-package-wrapper-lite{
  background-color: #fff;
  color: #66686A;
}
.pricing-package-wrapper-premium{
background-color: var(--site-primary-color);
color: #fff;
}
.pricing-package-wrapper-enterprise{
background-color: #333;
color: #fff;
}
ul {
list-style-type: none;
margin: 0;
padding: 0;
}
.pricing-package-feature{
display: flex;
align-items: center;
gap: 5px;
font-size: 18px;
font-weight: 400;
margin: 8px 0px;
color: inherit;
}

.pricing-type-selector-wrapper > button:hover{
color: var(--site-primary-color);
}
.pricing-type-active{
background-color: var(--site-primary-color) !important;
color: #fff !important;
}
.pricing-cards{
margin-top: 80px;
max-width: 1140px;
margin-right: auto;
margin-left: auto;
}

.pricing-heading-wrapper{
max-width: 50%;
margin: auto;
}
.pricing-heading-title{
color: #333;
font-size: 32px;
font-weight: 700;
line-height: 38.4px;
margin : 0;
text-align: center;
}
.pricing-heading-content{
color: #66686A;
font-size: 19px;
font-weight: 400;
text-transform: capitalize;
line-height: 31px;
margin: 15px 0 0 0;
padding: 20px;
}
.pricing-package-inner{

padding: 34px 44px;
}
.pricing-package-title{
padding: 0;
text-align: center;
font-size: 20px;
font-weightL 500;
text-transform: uppercase;
line-height: 30px;
padding: 0px;
}
.pricing-package-price{
padding: 0 0 20px 0;
border-radius: 0;
text-align: center;
margin: 10px 0;
}
.price-prefix, .price-amount {
    font-size: 60px;
    font-weight: 600;
}
    .price-prefix{
        line-height: 72px;

    }
  .price-suffix{
  font-size: 24px;
  font-weight: 500;

  }
  .price-description{
  font-size: 19px;
  font-weight: 400;
  line-height: 30px;
  color: inherit;
  margin: 10px 0;
  }
  .pricing-package-features{
  text-align: left;
  }
  .pricing-package-feature-inner > span{
    padding-left: 16px;
    color: inherit;
  }
    .pricing-package-feature-inner > span:hover{
    color: #74E18C;
    }
    .pricing-package-wrapper-premium .pricing-package-button{
      background: #fff;
    }
    .pricing-package-wrapper-premium .pricing-package-button:hover{
      background: #333;
      color: #fff;
    }
    .pricing-package-wrapper-enterprise .pricing-package-button{
      background: #333;
            color: #fff;

    }
    .pricing-package-wrapper-enterprise .pricing-package-button:hover{
      background: var(--site-primary-color);
    }
.pricing-package-button{
padding: 14px;
margin: 60px 0 0 0;
border-style: solid;
border-width: 1px;
border-radius: 10px;
text-align: center;
display: block;
width: 100%;
 font-size: 19px;
  font-weight: 400;
  text-decoration: none;
  border-color: #E7E7E7;
  transition: all 0.3s;
}
.pricing-package-button:hover{
  background-color: #333;
  color: #fff;
  cursor: pointer;
 
}
  .pricing-feature{
  position: absolute;
  top: 20px;
  right: 20px;
  text-align: center;
  font-size: 15px;
  font-weight: 400;
  text-transform: capitalize;
  border: 1px dashed #3E8FEE;
  border-radius: 35px;
  padding: 5px 12px 3px 12px;
  color: #fff;
  background-color: #333;
  }

`

export default PricingStyleWrapper
