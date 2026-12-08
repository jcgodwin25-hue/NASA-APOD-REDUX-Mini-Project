import { Outlet, Link } from "react-router-dom";//"Outlet allows you to keep a persistant layout format of your Nav bar." and Link updates the URL whenever a person clicks on the URL to go to the specific page, so that the Datat neccessary for that page will be displayed.
import GitHubFooter from "./GitHubFooter";//Imports the GitHubFooter component so that I can render it as a shared layout across every page of the applicaiton.

const Layout = () => (//
  <div className="text-center my-5">
    <nav>
      <p className="lead">
        <Link to="/">Home</Link> |
        <Link to="/nothing-here">Nothing Here</Link> |
        <Link to="/redux-textbox">Redux Text Box</Link> |
        <Link to="/redux-nasaapod">NASA APOD API</Link> |
        <Link to="/Issatab">Issa Tab</Link> |
        {/* <Route path="redux-textbox" element={<ReduxTextBox />} /> */}
        {/* <Route path="redux-nasa-image" element={<NASAImage />} /> */}
      </p>
    </nav>
    <hr></hr> because  
    <Outlet /> 
    <hr></hr>
    <GitHubFooter />
  </div>
);

export default Layout;
//When you delete <Outlet /> it takes away the conten of each page. Because it acts as a place holder tag for the content of the layout of each individual page
