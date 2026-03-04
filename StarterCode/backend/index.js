const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

//implement the CORS config
app.use(cors());

//function to generate a url for getting a random image from picsum (unused)
//const fetchImageUrl = ...

//products array
let products = [
    { id: 1, name: 'Product 1', description: 'description 1', price: 100, imageUrl: `https://picsum.photos/seed/${Math.random()}/200/200` },
    { id: 2, name: 'Product 2', description: 'description 2', price: 200, imageUrl: `https://picsum.photos/seed/${Math.random()}/200/200` },
    { id: 3, name: 'Product 3', description: 'description 3', price: 300, imageUrl: `https://picsum.photos/seed/${Math.random()}/200/200` },
    { id: 4, name: 'Product 4', description: 'description 4', price: 150, imageUrl: `https://picsum.photos/seed/${Math.random()}/200/200` },
    { id: 5, name: 'Product 5', description: 'description 5', price: 500, imageUrl: `https://picsum.photos/seed/${Math.random()}/200/200` },
    { id: 6, name: 'Product 6', description: 'description 6', price: 50, imageUrl: `https://picsum.photos/seed/${Math.random()}/200/200` },
];

//implement the get api for getting products
app.get('/api/products', (req, res) => {
    res.json(products);
});

//implement the delete api for deleting a product by Id
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
        products.splice(index, 1);
        res.status(200).json({ message: 'Product deleted successfully' });
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
