import styled from "styled-components"

const TestimonialStyleWrapper = styled.section`

padding-top: 50px;
text-align: center;
span{
display: block;
font-size: 18px;
font-weight: 500;
color: var(--site-primary-color);
margin-bottom: 24px;
padding-top: 5px;
text-transform: uppercase;
line-height: 28px;
}
.wrapper > h3{
color: #333;
margin-bottom: 24px;
margin-top: -0.2em;
text-transform: capitalize;
font-weight: 600;
font-size: 48px;
line-height: 1.125;
}
             .swiper-slide{
                width: 600px !important;
                    margin: 18px;

             }

.testimonial-item{
text-align: left;
    height: 100%;
        background-color: #F5F7FA;
    -webkit-box-shadow: 0px 3px 15px rgba(0, 0, 0, 0.04);
    box-shadow: 0px 3px 15px rgba(0, 0, 0, 0.04);
    border-radius: 20px;
    position: relative;
    padding: 30px;
}
    .review-stars{
    margin-bottom: 20px;
    }
    .review-stars > svg{
    margin-right: 5px;
    }
    .review-text{
        margin-bottom: -0.5em;
        margin: 0 0 18px 0;
        color: #788094;
        line-height: 1.75;
    }
        .testimonial-info-wrapper{
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
            .client-info-content h3{
                font-size: 20px;
                margin: 0 0 3px 0;
            }
                .client-info-content p{
                font-size: 14px;
                margin-bottom: 0
                display: block;
                }
               
`
export default TestimonialStyleWrapper
