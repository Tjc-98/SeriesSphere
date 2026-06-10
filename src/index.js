import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import firebaseConfig from "./js/firebaseConfig";
import AnimeModel from "./js/AnimeModel";
import UserModel from "./js/UserModel";
import 'bootstrap/dist/css/bootstrap.min.css';

const animeModel = new AnimeModel();
const userModel = new UserModel({ animeModel: animeModel });

const root = createRoot(document.getElementById("app"));
root.render(<App animeModel={animeModel} userModel={userModel} />);

