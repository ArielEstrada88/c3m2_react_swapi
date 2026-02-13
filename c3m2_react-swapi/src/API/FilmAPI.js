import axios from "axios";

// Fetch all films
export const GetFilms = () => {
    return axios.get("https://swapi.tech/api/films");
};

// Fetch a single film by ID
export const GetFilmById = (id) => {
    return axios.get(`https://swapi.tech/api/films/${id}`);
};
