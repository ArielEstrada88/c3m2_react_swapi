import React, { useState } from "react"; // <-- import useState
import CharacterComponent from "../components/CharacterComponent";
import { Container, Form, FormControl } from "react-bootstrap";

const Characters = () => {
    // Step 1: Create a state variable to store what the user types
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <Container>
            <h2 className="text-center mb-4">Star Wars Characters</h2>

            {/* Step 2: Controlled input */}
            <Form className="d-flex mb-4">
                <FormControl
                    type="search"
                    placeholder="Search Characters"
                    className="me-2"
                    aria-label="Search"
                    value={searchQuery} // link input value to state
                    onChange={(e) => setSearchQuery(e.target.value)} // update state when typing
                />
            </Form>

            {/* Step 3: Pass the searchQuery to CharacterComponent */}
            <CharacterComponent searchQuery={searchQuery} />
        </Container>
    );
};

export default Characters;
