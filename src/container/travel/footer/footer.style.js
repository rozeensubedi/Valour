import styled from "styled-components";

const FooterStyle = styled.footer`

background-color: #161616;
  color: #fff;
  padding: 50px 20px 20px 20px;



  .footer-list {
    margin-bottom: 20px;
  }

  .site-title {
    margin-bottom: 20px;
    text-transform: uppercase;
  }



  

  .list-item {
    padding: 10px 0;
    color: #fff;
 
    font-size: 1.2rem;
  }

  .list-item:hover {
    color: #fff;
  }

  .footer-list-second {
    text-align: start;
    
  }

  .footer-list-second p {
  font-size: 1.2rem;
  }

  .footer-list-second p a{
   text-decoration: underline;
  }

  .footer-divider {
    border: none;
    width: 100%;
    margin: 10px 0;
  }

 
  .footer-bottom-area {
    
    display: flex;
    align-items: center;
    gap:1.5rem;
    font-size: 1.2rem;
    
  }
  .footer-bottom-area a{
   text-decoration: underline;
  }

  .footer-bottom-area p{
    font-size: 1.2rem;
  }
.footer-bottom-area span p{
    font-size: 2rem;
    
  }
  

  


  a {
    color: #fff;
  }

  



 .acrd-wrapper {
  background-color: #161616;
  color: #fff;
  
 }
  .acrd-container {
  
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
    padding: 10px 0px 10px 0px;
    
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

 
    
    
    


`;

export default FooterStyle; 




