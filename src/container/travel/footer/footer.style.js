import styled from "styled-components";

const FooterStyle = styled.footer`

background-color: #161616;
  color: #fff;
  padding: 50px 20px 20px 20px;

  
  .column-row {
    
    
    justify-content: space-between;
    color: #fff;
  }

  .footer-list {
    margin-bottom: 20px;
  }

  .site-title {
    margin-bottom: 20px;
    text-transform: uppercase;
  }

  .column {
    
    padding: 10px;
  }

  

  .list-item {
    padding: 10px 0;
    color: #fff;
    display: block;
  }

  .list-item:hover {
    color: #fff;
  }

  .footer-divider {
    border: none;
    width: 100%;
    margin: 10px 0;
  }

  .footer-bottom-area {
    
    justify-content: space-between;
    
  }

  .footer-bottom-area .column {
    
    text-align: center;
    padding: 10px;
  }

  .footer-list {
    text-align: center;
  }



  a {
    color: #fff;
  }



 .acrd-wrapper {
  background-color: #161616;
  color: #fff;
  
 }
  .acrd-container {
  width: 90%;
  margin: auto;
  background-color: #161616;
  color: #fff;
  padding: 20px;
  display: none;
  }

  .acrd {
  background-color: #161616;
  color: #fff;
  
  }
  .acrd-list a{
  width: 100%;
  color: #fff;
  }

  .acrd-list-item {
    padding: 10px;
    
  }

 .accordian-item{
 background-color: #161616;
 color: #fff;
 border: none;
 boarder-radius: none;
//  margin-bottom: 2rem;
 }

@media (max-width: 1200px){
  .detail-rowcolumn {
  display: none;
  
  }

  .column column-4 {
    padding: 0px;
    margin: 0px;  
  }

  .acrd-container {
      display: block;
    }

  .column column-2  {
      flex-direction: column;
      align-items: center;
    }

    .footer-bottom-area {
      padding: 10px 20px;
      margin: 10px 20px;
    }
    
    


`;

export default FooterStyle; 




