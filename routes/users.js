const express = require('express');
const router = express.Router()
const {user} = require("../database/models/index.js")

router.get('/', async (req, res) => {
    try {
        const userprofile= await user.findAll();
        res.json(userprofile);
    } catch (error) {
        console.error('Error fetching user', error);
        res.status(500).json({ error: 'Failed to fetch user' });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const userprofile = await user.findByPk(req.params.id);
        
        if (!userprofile) {
            return res.status(404).json({ error: 'userprofile not found' });
        }
        
        res.json(userprofile);
    } catch (error) {
        console.error('Error fetching userprofile:', error);
        res.status(500).json({ error: 'Failed to fetch userprofile' });
    }
});
router.post('/', async (req, res) => {
    try {
        const { username,email } = req.body;
         if(!username){return res.status(400).json({ error:' username is required'})}
          if(!email){return res.status(400).json({ error:' email is required'})}
          if( typeof(username)!==("string")){return res.status(400).json({error:'username string is required'})}
          if(typeof(email)!==("string")){return res.status(400).json({error:"email string is required"})}
          
        const newuser = await user.create({
           username,
           email
        });
        
        res.status(201).json(newuser);
    } catch (error) {
        console.error('Error creating newuser:', error);
        if(error.name ==="SequelizeUniqueConstraintError"){return res.status(409).json({error:'duplicate username' })}
        res.status(500).json({ error: 'Failed to create newuser' });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { username,email } = req.body;
         if(!username){return res.status(400).json({ error:' username is required'})}
          if(!email){return res.status(400).json({ error:' email is required'})}
          if( typeof(username)!==("string")){return res.status(400).json({error:'username string is required'})}
          if(typeof(email)!==("string")){return res.status(400).json({error:"email string is required"})}
        const [updateduserCount] = await user.update(
            {username,email},
            { where: { id: req.params.id } }
        );
        
        if (updateduserCount === 0) {
            return res.status(404).json({ error: 'user not found' });
        }
        
        const updateduser = await user.findByPk(req.params.id);
        res.json(updateduser);
    } catch (error) {
        console.error('Error updating user:', error);
         if(error.name ==="SequelizeUniqueConstraintError"){return res.status(409).json({error:'duplicate username' })}
        res.status(500).json({ error: 'Failed to update user' });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const deleteduserid = await user.destroy({
        where: { id: req.params.id }
        });
        
        if (deleteduserid === 0) {
            return res.status(404).json({ error: 'userid not found' });
        }
        
        res.json({ message: 'userid deleted successfully' });
    } catch (error) {
        console.error('Error deleting userid:', error);
        res.status(500).json({ error: 'Failed to delete userid' });
    }
});
module.exports =router
