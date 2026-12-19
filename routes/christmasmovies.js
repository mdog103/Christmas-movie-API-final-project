const express = require('express');
const router = express.Router()
const {christmasMovie, sequelize} = require("../database/models/index.js");
const requireAuth = require('../middleware/requireAuth.js');
const requireadmin = require('../middleware/requireadmin.js')
const {Op} = require('sequelize')

router.get('/', async (req, res) => {
    try { const {title,genre,releaseYear} = req.query
    const where = {};
    if (title){where.title = {[Op.like]:`%${title}%`}}
    if (genre){where.genre =genre}
    if (releaseYear){where.releaseYear=Number(releaseYear)}
   
    if(releaseYear&&!Number.isInteger(Number(releaseYear))){
      
  

     res.status(400).json({error:'release year must be an integar'})}
        const movies= await christmasMovie.findAll({where});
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
router.post('/',requireAuth,requireadmin, async (req, res) => {
    try {
        const { title, releaseYear,genre } = req.body;

          if(!title){return res.status(400).json({ error:' title is required'})}
          if(!releaseYear){return res.status(400).json({error:'releaseYear is required'})}
          if(!genre){return res.status(400).json({error:'genre is required'})}
          if(!Number.isInteger(releaseYear)){return res.status(400).json({error:'integer is required'})}
          if( typeof(title)!==("string")){return res.status(400).json({error:'title string is required'})}
          if(typeof(genre)!==("string")){return res.status(400).json({error:"genre string is required"})}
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
router.put('/:id',requireAuth,requireadmin, async (req, res) => {
    try {
        const { title,releaseYear,genre } = req.body;
        
          if(!title){return res.status(400).json({ error:' title is required'})}
          if(!releaseYear){return res.status(400).json({error:'releaseYear is required'})}
          if(!genre){return res.status(400).json({error:'genre is required'})}
          if(!Number.isInteger(releaseYear)){return res.status(400).json({error:'integer is required'})}
          if( typeof(title)!==("string")){return res.status(400).json({error:'title string is required'})}
          if(typeof(genre)!==("string")){return res.status(400).json({error:"genre string is required"})}
        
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
router.delete('/:id',requireAuth,requireadmin, async (req, res) => {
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
