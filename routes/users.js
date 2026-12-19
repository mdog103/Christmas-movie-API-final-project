const express = require('express');
const router = express.Router()
const {user} = require("../database/models/index.js")
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const requireAuth = require('../middleware/requireAuth.js')
const requireadmin = require('../middleware/requireadmin.js')
router.get('/',requireAuth,requireadmin ,async (req, res) => {
    try {
        const userprofile= await user.findAll({attributes:["id","username","email","role"]});
        res.json(userprofile);
    } catch (error) {
        console.error('Error fetching user', error);
        res.status(500).json({ error: 'Failed to fetch user' });
    }
});
router.get('/:id',requireAuth, async (req, res) => {
    try{ 
        if (req.user.id !== Number(req.params.id)&& req.user.role!=='admin'){
         return res.status(403).json({error:'access denied. admin role required'})
        }
        const userprofile = await user.findByPk(req.params.id,{attributes:["id","username","email","role"]});
        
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
        const { username,email,password } = req.body;
         if(!username){return res.status(400).json({ error:' username is required'})}
          if(!email){return res.status(400).json({ error:' email is required'})}
          if(!password){return res.status(400).json({error:'password is required'})}
          if( typeof(username)!==("string")){return res.status(400).json({error:'username string is required'})}
          if(typeof(email)!==("string")){return res.status(400).json({error:"email string is required"})}
          if(typeof(password)!==("string")){return res.status(400).json({error:"password string is required"})}
          const hashedPassword = await bcrypt.hash(password, 10);
        
        const newuser = await user.create({
           username,
           email,
           password:hashedPassword,
           role:"user"
        });
          
        
        // Create user
       
        res.status(201).json({
            id:newuser.id,
            username:newuser.username,
            email:newuser.email,
            role:newuser.role
    });
    } catch (error) {
        console.error('Error creating newuser:', error);
        if(error.name ==="SequelizeUniqueConstraintError"){return res.status(409).json({error:'duplicate username' })}
        res.status(500).json({ error: 'Failed to create newuser' });
    }
    
});
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const founduser = await user.findOne({ where: { email } });
        if (!founduser) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        
        const isValidPassword = await bcrypt.compare(password, founduser.password);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        
        // Create session (TODO: Replace with JWT)
    const token = jwt.sign(
            { 
                id: founduser.id, 
                username: founduser.username, 
                email: founduser.email,
                role: founduser.role
            }, 
            process.env.JWT_SECRET, 
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )
          res.json({
            message: 'Login successful',
            token: token,
            user: {
                id: founduser.id,
                username: founduser.username,
                email: founduser.email,
                role: founduser.role
            }
        });
        
    } catch (error) {
        console.error('Error logging in user:', error);
        res.status(500).json({ error: 'Failed to login' });
    }
});
router.post('/logout',requireAuth,async (req,res)=>{
  res.json({message:'logout successfull'});
});
        
router.put('/:id',requireAuth, async (req, res) =>  { 
        if (req.user.id !== Number(req.params.id)&& req.user.role!=='admin'){
         return res.status(403).json({error:'access denied. admin role required'})
        }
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
        
        const updateduser = await user.findByPk(req.params.id,{attributes:["id","username","email","role"]});
        res.json(updateduser);
    } catch (error) {
        console.error('Error updating user:', error);
         if(error.name ==="SequelizeUniqueConstraintError"){return res.status(409).json({error:'duplicate username' })}
        res.status(500).json({ error: 'Failed to update user' });
    }
});
router.delete('/:id',requireAuth, async (req, res) => {  if (req.user.id !== Number(req.params.id)&& req.user.role!=='admin'){
         return res.status(403).json({error:'access denied. admin role required'})
        }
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
