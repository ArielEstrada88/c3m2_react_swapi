import axios from 'axios';

// Base URL for the Star Wars API
const BASE_URL = 'https://swapi.tech/api/people/';

// Function to get all characters
export function GetCharacters() {
    return axios.get(BASE_URL);
}

// Function to get a character by ID
export function GetCharacterById(id) {
    return axios.get(`${BASE_URL}${id}`);
}
