import logo from '../assets/flipkart-plus_8d85f4.png'
import { LogoImage, NavbarContainer, NavLink, SearchInput } from '../Styles/Navbar.styles'

export function Navbar(){
    return(
       
             <NavbarContainer>
            <NavLink href="/">
            <LogoImage src={logo}  />
            </NavLink>
           
            <SearchInput type="text" placeholder='Search for products, brands and more'/>
            <NavLink href="/account/login?ret=/search%3Fq%3Dmobiles%26as%3Don%26as-show%3Don%26otracker%3DAS_Query_TrendingAutoSuggest_1_0_na_na_na%26otracker1%3DAS_Query_TrendingAutoSuggest_1_0_na_na_na%26as-pos%3D1%26as-type%3DTRENDING%26suggestionId%3Dmobiles%26requestId%3D00455b9f-ce7b-4b39-bcae-8da3f1a8437e"> Login </NavLink>
            <NavLink href="https://seller.flipkart.com/sell-online/?utm_source=fkwebsite&utm_medium=websitedirect" >
            <span>Become a Seller</span>
            </NavLink>
            <div>More</div>
            <NavLink href="/viewcart?exploreMode=true&preference=FLIPKART">
            <span>Cart</span>
            </NavLink>
            </NavbarContainer>
      
       
    )    
}