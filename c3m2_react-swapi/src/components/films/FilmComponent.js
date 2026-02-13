import React, { useEffect, useState } from "react";
import { GetFilms } from "../../API/FilmAPI";
import { Card, Stack, Container, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";

const FilmComponent = ({ searchQuery }) => {
    const [films, setFilms] = useState([]);
    const [filteredFilms, setFilteredFilms] = useState([]);

    // Fetch all films on mount
    useEffect(() => {
        GetFilms()
            .then((response) => {
                const films = response.data.result; // SWAPI returns {result: {...}}
                setFilms(films);
                setFilteredFilms(films);
            })
            .catch((error) => {
                console.error("Error fetching films:", error);
            });
    }, []);

    // Filter films by search query
    useEffect(() => {
        if (searchQuery) {
            const filtered = Object.values(films).filter((film) =>
                film.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredFilms(filtered);
        } else {
            setFilteredFilms(Object.values(films));
        }
    }, [searchQuery, films]);

    return (
        <Container className="my-4">
            <Stack gap={3}>
                {filteredFilms.length > 0 ? (
                    filteredFilms.map((film) => (
                        <Card key={film.uid} className="shadow-sm">
                            <Card.Body className="d-flex justify-content-between align-items-center">
                                <div>
                                    <Card.Title className="mb-0">{film.name}</Card.Title>
                                    <Card.Text className="text-muted">Film ID: {film.uid}</Card.Text>
                                </div>
                                <Link
                                    to={`/ViewFilm/${film.uid}`}
                                    className="btn btn-outline-primary"
                                >
                                    View Details
                                </Link>
                            </Card.Body>
                        </Card>
                    ))
                ) : (
                    <Container
                        className="d-flex justify-content-center align-items-center"
                        style={{ height: "50vh" }}
                    >
                        <Spinner animation="grow" />
                    </Container>
                )}
            </Stack>
        </Container>
    );
};

export default FilmComponent;
