import styled from "styled-components"
import bgImage from '../../../common/assets/images/bg-vid.jpg';

export const ClientWrapper = styled.div`
#our-clients span{
    font-weight: 300;
    font-size: 17px;
    text-transform: uppercase;
    letter-spacing: 7px;
    margin-bottom: 10px;
    line-height: 1.4;
}
#our-clients h2{
    font-sizE: 48px;
    font-weight: 500;
    margin-bottom: 20px !important;
    color: -webkit-gradient(linear, left top, right top, from(#FF6809), color-stop(50%, #FFC709), to(#FFE709));
    color: -webkit-linear-gradient(left, #FF6809, #FFC709, #FFE709);
    color: -o-linear-gradient(left, #FF6809, #FFC709, #FFE709);
    color: linear-gradient(to right, #FF6809, #FFC709, #FFE709);
    line-height: 1.4;   
}
#our-clients p{
    color: #a4a7b1;
    font-size: 16px;
    font-weight: 300;
    line-height: 2;
    margin: 0;
}
.clients-container{
    display: flex;
    gap: 20px;
    justify-content: space-around;
}
.client-card{
    width: 200px;
    height: 100px;
    border: 1px solid #333;
    display: flex;
    justify-content: center;
    align-items: center;
}
.client-card img{
    width: 50%;
    height: 50%;
}
`;