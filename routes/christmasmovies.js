const express = require('express');
const router = express.Router()
const {christmasMovie} = require("../database/models/index.js")

router.get('/', async (req, res) => {
    try {
        const movies= await christmasMovie.findAll();
        res.json(movies);
    } catch (error) {
        console.error('Error fetching christmasMovie:', error);
        res.status(500).json({ error: 'Failed to fetch christmasMovie' });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const moviesID = await christmasMovie.findByPk(req.params.id);
        
        if (!moviesID) {
            return res.status(404).json({ error: 'moviesID not found' });
        }
        
        res.json(moviesID);
    } catch (error) {
        console.error('Error fetching MovieID:', error);
        res.status(500).json({ error: 'Failed to fetch movieID' });
    }
});
router.post('/', async (req, res) => {
    try {
        const { title, releaseYear,genre } = req.body;
        
        const newMovie = await christmasMovie.create({
            title,
            releaseYear,
            genre
           
        });
        
        res.status(201).json(newMovie);
    } catch (error) {
        console.error('Error creating newMovie:', error);
        res.status(500).json({ error: 'Failed to create newMovie' });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { title,releaseYear,genre } = req.body;
        
        const [updatedmovieCount] = await christmasMovie.update(
            { title, releaseYear,genre },
            { where: { id: req.params.id } }
        );
        
        if (updatedmovieCount === 0) {
            return res.status(404).json({ error: 'movie not found' });
        }
        
        const updatedmovie = await christmasMovie.findByPk(req.params.id);
        res.json(updatedmovie);
    } catch (error) {
        console.error('Error updating movie:', error);
        res.status(500).json({ error: 'Failed to update movie' });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const deletedmoviesid = await christmasMovie.destroy({
        where: { id: req.params.id }
        });
        
        if (deletedmoviesid === 0) {
            return res.status(404).json({ error: 'movieid not found' });
        }
        
        res.json({ message: 'movieid deleted successfully' });
    } catch (error) {
        console.error('Error deleting movieid:', error);
        res.status(500).json({ error: 'Failed to delete movieid' });
    }
});
module.exports =router
