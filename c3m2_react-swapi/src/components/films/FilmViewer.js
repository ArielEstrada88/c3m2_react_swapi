import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetFilmById } from "../../API/FilmAPI";
import { Card, Container, Spinner } from "react-bootstrap";

const FilmViewer = () => {
    const { id } = useParams();
    const [film, setFilm] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        GetFilmById(id)
            .then((response) => {
                setFilm(response.data.result);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching film:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <Container className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
                <Spinner animation="grow" />
            </Container>
        );
    }

    if (!film) {
        return <p className="text-center">Film not found.</p>;
    }

    return (
        <Container>
            <Card className="shadow-sm">
                <Card.Body>
                    <Card.Title>{film.name}</Card.Title>
                    <Card.Text>Release Date: {film.properties.release_date}</Card.Text>
                    <Card.Text>Director: {film.properties.director}</Card.Text>
                    <Card.Text>Producer: {film.properties.producer}</Card.Text>
                    <Card.Text>Description: {film.description}</Card.Text>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default FilmViewer;
