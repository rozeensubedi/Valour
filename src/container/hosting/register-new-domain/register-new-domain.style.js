import styled from "styled-components"

const RegisterNewDomainWrapper = styled.div`
padding-bottom: 50px;
 h2{
 text-align:center;
 font-size: 30px;
 font-weight: 700;
 color: #121212;
 line-height: normal;
 margin-bottom: 15px;
 }
 .subtitle-text{
 text-align: center;
 font-size: 16px;
 font-weight: 300;
 line-height: 30px;
 color: #757575;
 margin-bottom: 10px;
 }
 .domain-list-wrapper h3{
    border-bottom: 1px solid #ededed;
    color: gray;
    font-weight: 300;
    padding-bottom: 10px;
    font-size: 20px;
    line-height: normal;
 }  
    .domain-list-wrapper h3 > span{
    color: #121212;
    font-weight: 400;
    }
    ul{
    margin: 0 0 20px 0;
    padding: 0;
    }
    ul > li{
    border-bottom: 1px solid #ededed;
    padding: 10px 0;
    width: 100%;
    display: flex;
    justify-content: space-between;
    }
    ul li > span{
    color: #121212;
    display: block;
    font-size: 22px;
    line-height: 32px;
    font-weight: 500;
    }
    ul li >a{
    margin: 0;
    text-align: right;
    padding: 11px 20px;
    line-height: 16px;
    color: #fff;
    background: #2a99d8;
    cursor: pointer;
    display: inline-block;
    font-size: 15px;
    zoom: 1;
    border-radius: 3px;
    -webkit-border-radius: 3px;
        transition: all 300ms linear;

    }
        ul li > a:hover{
            background: #248ac5;}
`

export default RegisterNewDomainWrapper
