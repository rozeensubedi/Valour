import styled from "styled-components"

export const ContactUsStylingWrapper = styled.div`
.contact-us-wrapper{
    width: 95%;
    margin: auto;
    padding-top: 50px;
}
.contact-us-section-header{
    color: #717171;
    margin-bottom: 20px;
    font-size: 1.2em;
    letter-spacing: 0.05em;
    background: transparent;
    border: 0;
    margin: 0;
    display: flex;
    align-items: center;
    text-align: start;
    justify-content: start;
    position: relative;
    font-size: 26px;
    font-weight: 400;
    margin: 0 5px;
    flex-wrap: wrap;
}
.contact-us-header-circle{
    animation: zoom-style 0.7s infinite linear alternate;
}

@keyframes zoom-style
{
0% {
    -webkit-transform: scale(1.1);
    transform: scale(1.1);
}

100% {
    -webkit-transform: scale(1.5);
    transform: scale(1.5);
}
}
.header-text{
    margin-left: 20px;
    position: relative;
    align-items: center;
    display: inline-flex;
}
.contact-us-wrapper > .column-row{
    gap: 80px;
}
.contact-us-form h1{
    font-size: 50px;
    font-weight: 600;
    line-height: 1.16;
    color: #black;
    transition: all .25s cubic-bezier(.26,-.14,0,1.01);
}
    .form-section{
        margin-top: 50px;
    }
    .form-section .column-row{
        justify-content: space-between;

    }
    .form-section .form-group{
       margin: right: 40px;
        margin-bottom: 45px;
    }
    .form-group input[type="text"], .form-group textarea{
        border-radius: 0;
        border-width: 0 0 2px 0;
        padding: 15px 0;
        border-color: rgba(113,113,113,0.7);
        background: none;
        outline: none;
        font-size: 16px;
        line-height: 16px;
    }
    .form-group span{
        color: red;
        transition: 1s all cubic-bezier(0.4, 0, 1, 1);
    }
    .contact-us-infos{
        border: 1px solid orange;
        padding:60px;
max-height: 750px;
margin-bottom: 50px;
    }
    .contact-us-infos h4{
        margin-bottom: 8px;
        line-height: 1.16em;
        font-weight: 600;
        font-size: 30px;
    }
    .contact-us-infos h2{
        font-size: 50px;
        line-height: 1.2;
        margin-bottom: 20px;
        font-weight: 600;
        color:#333;
    }
    .contact-us-infos .paragraph{
        padding: 0px;

    }
    .contact-us-infos img{
        height: auto;
        max-width: 100%;
        border: none;
        border-radius: 0;
        box-shadow: none;
        margin-bottom: 60px;
    }
    .enquries .links-wrapper{
        margin: 20px 0;
    }
    .enquries a{
        display: block;
        margin: 0;
        padding: 0;
        text-decoration: none;
        font-weight: 400;
        line-height: 1.64em;
        color: #333;
        cursor: pointer;
    }
    .enquries .social-links{
        display: flex;
        gap: 20px;
        justify-content: flex-start;
        align-items: center;
        margin-bottom: 20px;
    }
    .enquries .social-links > a{
        border: 1px solid black;
        padding: 5px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
    }
    .enquries p{
        color: #B5B5B5;

    }
    .error-message-container{
        display: flex;
        padding: 20px;
        align-items: center;
        gap: 20px;
        background-color: #ffcccc;
    border: 1px solid #ff9999;
    color: #d01313;
    margin-bottom: 30px;
    }
    .error-message-container p{
        margin: 0 !important;
        color: #d01313;
    }
    

    @media (max-width: 991px) {
        .contact-us-infos{
            flex: 0 0 95% !important;
            max-width: 95.66%;
            margin: 0 15px  20px 15px;
            min-height: 750px;
            max-height: 1000px;
        }
    }
`
