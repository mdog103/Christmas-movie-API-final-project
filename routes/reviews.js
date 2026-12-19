const express = require('express');
const router = express.Router()
const {reviews} = require("../database/models/index.js")
const requireAuth = require('../middleware/requireAuth.js');
const { withSqliteForeignKeysOff } = require('sequelize/lib/dialects/sqlite/sqlite-utils');
router.get('/', async (req, res) => {
    try {
        const reviewer= await reviews.findAll();
        res.json(reviewer);
    } catch (error) {
        console.error('Error fetching reviews', error);
        res.status(500).json({ error: 'Failed to fetch reviews ' });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const reviewid = await reviews.findByPk(req.params.id);
        
        if (!reviewid) {
            return res.status(404).json({ error: 'reviewid not found' });
        }
        
        res.json(reviewid);
    } catch (error) {
        console.error('Error fetching reviewid:', error);
        res.status(500).json({ error: 'Failed to fetch reviewid' });
    }
});
router.post('/',requireAuth, async (req, res) => {
    try {
        const { movieID,rating,reviewText } = req.body;
        const userID = req.user.id
        if(!movieID){return res.status(400).json({ error:' movieID is required'})}
        if(!userID){return res.status(400).json({error:'userID is required'})}
        if(!rating){return res.status(400).json({error:'rating is required'})}
        if(!reviewText){return res.status(400).json({error:'reviewText is required'})}
        if(!Number.isInteger(movieID)){return res.status(400).json({error:'integer is required'})}
         if(!Number.isInteger(userID)){return res.status(400).json({error:'integer is required'})}
        if(!Number.isInteger(rating)){return res.status(400).json({error:'integer is required'})}
         if(rating<1||rating>10) {return res.status(400).json({error:'rating between 1-10 is required'})}  
         if( typeof(reviewText)!==("string")){return res.status(400).json({error:'reviewText string is required'})
         }
        
         const newreviewer = await reviews.create({
           movieID,
           userID,
           rating,
           reviewText

        });
        
        res.status(201).json(newreviewer);
    } catch (error) { if(error.name === "SequelizeForeignKeyConstraintError")
        return res.status(400).json({error:"invalid movie or user id"})
        console.error('Error creating newreviewer:', error);
        res.status(500).json({ error: 'Failed to create newreviewer' });
    }
   
    });
router.put('/:id',requireAuth, async (req, res) => {
    try {
        const existingreview =  await reviews.findByPk(req.params.id)
        const { movieID,rating,reviewText } = req.body;
         if(!movieID){return res.status(400).json({ error:' movieID is required'})}
         if(!rating){return res.status(400).json({error:'rating is required'})}
        if(!reviewText){return res.status(400).json({error:'reviewText is required'})}
        if(!Number.isInteger(movieID)){return res.status(400).json({error:'integer is required'})}
         if(!Number.isInteger(rating)){return res.status(400).json({error:'integer is required'})}
         if(rating<1||rating>10) {return res.status(400).json({error:'rating between 1-10 is required'})}  
         if( typeof(reviewText)!==("string")){return res.status(400).json({error:'reviewText string is required'})}
         if (!existingreview) 
            return res.status(404).json({ error: 'review not found' });
     if (req.user.id !== Number(existingreview.userID)&& req.user.role!=='admin'){
         return res.status(403).json({error:'access denied. admin role required'})
        }
        
        const [updatedreviewCount] = await reviews.update(
            {movieID,rating,reviewText},
            { where: { id: req.params.id } }
        );
        
        if (updatedreviewCount === 0) {
            return res.status(404).json({ error: 'review not found' });
        }
        
        const updatedreview = await reviews.findByPk(req.params.id);
        res.json(updatedreview);
    } catch (error) {
        console.error('Error updating review:', error);
        res.status(500).json({ error: 'Failed to update review' });
    }
});
router.delete('/:id',requireAuth, async (req, res) => {
    try { const existingreview =  await reviews.findByPk(req.params.id)
         if (!existingreview) 
            return res.status(404).json({ error: 'review not found' });
     if (req.user.id !== Number(existingreview.userID)&& req.user.role!=='admin'){
         return res.status(403).json({error:'access denied. admin role required'})
        }
        const deletedreviewid = await reviews.destroy({
        where: { id: req.params.id }
        });
        
        if (deletedreviewid === 0) {
            return res.status(404).json({ error: 'reviewid not found' });
        }
        
        res.json({ message: 'reviewid deleted successfully' });
    } catch (error) {
        console.error('Error deleting reviewid:', error);
        res.status(500).json({ error: 'Failed to delete reviewid' });
    }
});
module.exports =router