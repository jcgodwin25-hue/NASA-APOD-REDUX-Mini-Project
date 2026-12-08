//This is your JavaScript entry point for your application

//This to the App.js which is the main component of your application.
//This also connects to React, which is your library responsible for rendering your components.
//This also connects to the redux, which is the centralized data management system.
//This also connects with React Router which is the system that handles the navigation between pages.


import { createRoot } from "react-dom/client"; //Creates a React root that manages rendering into an HTML application.
import { BrowserRouter } from "react-router-dom"; //This enables navigation between differen routes in your React project.
import { StrictMode } from "react"; //This enables additional development checks to help identify potential problems.

//main things needed for redux begin

import { Provider } from "react-redux"; //makes your Redux store available to the components inside it.
import { store } from "./store"; //because the code uses "store" the store.js file must provide an export named "store".

//main things needed for redux end

import App from "./App"; //imports the default export from your "App.js" file. App is the main component being rendered by your entry point.

import "./styles.css"; //imports the CSS file for styling your application. This is a side effect import, meaning it doesn't import any values but applies the styles globally.

const rootElement = document.getElementById("root");
const root = createRoot(rootElement); //this calls the "createRoot" function and passes the rootElement argument to it. 
                                     // The functino returns a React root object, which you store in the variable "root".
                                     //The root object allows React to manage the user interface inside the HTML container.

root.render( //this is where everything comes together. This tells React what component tree to render inside the HTML root container.
  <StrictMode>//wraps the entire application with React's development checks.
    <BrowserRouter>// gives the nested components access to React Router's routing context.
      <Provider store={store}> //This receives a prop named "store". This makes the redux store accessable inside the Provider.
        <App />//This tells React to render your main application component. The order of the components allows them to accesses their functionality.
      </Provider>
    </BrowserRouter>
  </StrictMode>
);

// root.render(
//   <StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </StrictMode>
// );

// your index.html and your index.js file connect. Your <div id="root"></div> is the id that your const rootElement = document.getElementById("root") is going to target.
// Then, React will render it via root.render and the <App /> is what does it, but it is nested within parent tags.

// mounting is imperative to understand as a jr developer, especially when you begin working with React's useEffect() hook.
