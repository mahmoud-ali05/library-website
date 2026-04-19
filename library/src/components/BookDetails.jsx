import React from 'react';
import './bookDetails.module.css';

const BookDetails = () => {
    return (
        <div className="book-details-container">
            <h1>Book Title</h1>
            <p>Author: Author Name</p>
            <p>Description: This is a detailed description of the book.</p>
            <p>Price: $0.00</p>
            <button className="add-to-cart-button">Add to Cart</button>
        </div>
    );
};

export default BookDetails;