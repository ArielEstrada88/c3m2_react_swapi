// src/pages/films/ViewFilm.js
import React from "react";
import FilmViewer from "../../components/films/FilmViewer"; // go up 2 folders then into components/films
import { Container } from "react-bootstrap";

const ViewFilm = () => {
    return (
        <Container>
            <h2 className="text-center mb-4">Film Details</h2>
            <FilmViewer />
        </Container>
    );
};

export default ViewFilm;
