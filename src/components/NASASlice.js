//this is the reducer file

//this should be linked to the main redux store, store.js

//and it should be used in the Text component.

//NASASlice.js

import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

let apikeyfromnasa = `Put your NASA API key here`; //replace this with your own NASA API key. You can get one from https://api.nasa.gov/
let loadApodURI = `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${apikeyfromnasa}`;
const requesttype = 'GET';
const defaultNASAObject = {
  copyright : "nothing yet",
  msg : "showing a default image",
  url : "\Camping Getaway view.jpg",
  date : "2021-10-13",
  explanation : "nothing yet",
  title : "nothing yet"
}

function fetchNASAAPODAPIdata() {
  console.log(`reached fetchNASAAPODAPIdata`)
  return fetch(
    loadApodURI,
    {
        method: requesttype,
    }
    )
    .then((response) => {
      if (!response.ok) {
        throw new Error(`NASA API error: ${response.status}`);
      } 

      return response.json();
    })
    .then((data) => {
      console.log("Success:", data);
      console.log("First NASA ObjecT:", data[0]);
      return {
        ...data[0],
        url: data[0].hdurl
      }; 
    }) //this is the data that will be returned to the component that called this function. The change due to the upated API URL from the website.
  .catch((error) => {
    console.error("Error:", error);
    throw error;
  });
}

//we need the initial state

const initialState = {
  value: "Hello World",
  status: "idle",
  nasaObject: defaultNASAObject
};

//the async thunks goes here.

//fetch call with thunk

export const fetchNASAAPODAPIdataAsync = createAsyncThunk(
  "nasa/fetchNASAAPODAPIdata",
  async () => {
    const response = await fetchNASAAPODAPIdata();
    // The value we return becomes the `fulfilled` action payload
    console.log(response);
    return response;
   }); //the async keyword makrs the function as asynchronos so that it will return a promise before the data renders.



//then we need the reducer. the main component that is exported
//to the view components

//payload contains the data that is 'dispatched' from the components

export const NASASlice = createSlice({
  name: "nasa",
  initialState,
  reducers: {
    resetNasa: (state, action) => {
      state.nasaObject = defaultNASAObject;
    }
  },

  //add an extra reducer

  extraReducers: (builder) => {
    builder
      //add the extra reducer for the NASA APOD API call

      .addCase(fetchNASAAPODAPIdataAsync.pending, (state) => {
        state.status = "loading";
        state.nasaObject.msg = "loading the image from the NASA APOD API";
      }) //what this does, is the .assCase registers a reducer function to handle the action of displaying "loading" and "loading image from the NASA APOD API" whenever the user clicks the button "get NASA data"
      .addCase(fetchNASAAPODAPIdataAsync.fulfilled, (state, action) => {
        state.status = "idle";
        state.nasaObject = action.payload;
        state.nasaObject.msg = "showing the image from the NASA APOD API";
        //state.value = action.payload;
      }) //This add case displays when the data from the API loads after the user clicks the button.

      .addCase(fetchNASAAPODAPIdataAsync.rejected, (state, action) => {
        state.status = "failed";
        state.nasaObject.msg ="Failed to load NASA data";

        console.error(action.error.message);
  })
},
});

//then we need the action

export const { resetNasa } = NASASlice.actions;

//then we need the selector
//this is how the components get the new, updated value
export const selectnasaObject = (state) => state.nasa.nasaObject;

//then we need the export

export default NASASlice.reducer;
