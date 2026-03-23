import styled from "styled-components";

export const NavbarContainer=styled.div`
background-color:#2874f0;
display:flex;
flex-direction: row;
height: 56px;
width: 100%;
align-items:center;
justify-content:space-around;
`

export const NavLink = styled.a`
  text-decoration: none;
  color: white;
  font-weight: 600;
  font-size: 16px;
  line-height:20px;
 font-family: 'Roboto', sans-serif;

`

export const SearchInput = styled.input`
  width: 550px;
  height: 36px;
  border: none;
  margin-top:5px;
  margin-bottom:5px;
  outline:none;
  border-radius: 2px;
  font-size: 14px;
  font-family: 'Roboto', sans-serif;

`


export const LogoImage = styled.img`
  width: 75px;
  margin-right:55px;
`;