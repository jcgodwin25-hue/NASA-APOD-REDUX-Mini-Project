import { Routes, Route } from "react-router-dom"; //Routes groups all of your route definitiosn in your application, and Route defines the URL paths and components your application will render.
import Home from "./components/Home";
import Layout from "./components/Layout";
import NoMatch from "./components/NoMatch";
import ReduxTextBox from "./components/ReduxTextBox";
import ReduxNASAAPOD from "./components/ReduxNASAAPOD";
import Issatab from "./components/Issatab";




//The App() function is the main React component that returns the JSX structure containing my application's routes. Within this function, React Router determines which page component should be rendered based on the URL the user navigates to.
function App() {
  return (
    <div className="App">
      <hr></hr>
      <Routes>//Sets up all pages that will be rendered
        <Route path="/" element={<Layout />}>//Renders the specific component/page to be able to navigate to.
          <Route index element={<Home />} />//Renders the Home page whenever a user navigates to it mannually. 
          {/* Using path="*"" means "match anything", so this route
                acts like a catch-all for URLs that we don't have explicit
                routes for. */}
          <Route path="*" element={<NoMatch />} />      
          <Route path="redux-textbox" element={<ReduxTextBox />} />
          <Route path="redux-nasaapod" element={<ReduxNASAAPOD />} />
          <Route path="Issatab" element={<Issatab />} />
        </Route>
      </Routes>
      {/* <FooterContact /> */}
      {/* <Ameesha /> */}
    </div>
  );
}

export default App;

//what this entire page does, is defines the routes and maps them to specific components (which are your other files) in your React application.
