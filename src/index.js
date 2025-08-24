import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ApolloProvider, InMemoryCache, ApolloClient } from "@apollo/client";
import dataReducer from "./store/dataSlice";
import jobReducer from "./store/jobSlice";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "./index.css";

const container = document.getElementById("root");
const root = createRoot(container);

// Configure Apollo Client
const client = new ApolloClient({
  uri: "http://localhost:4000/graphql", // Replace with your GraphQL API URL
  cache: new InMemoryCache(),
});

// Configure Redux Store
const store = configureStore({
  reducer: {
    data: dataReducer,
    job: jobReducer,
  },
});

root.render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <Provider store={store}>
        <App />
      </Provider>
    </ApolloProvider>
  </React.StrictMode>
);

reportWebVitals();
