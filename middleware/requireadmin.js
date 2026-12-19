function requireadmin(req,res,next){
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
    }
    
   
    if (req.user.role === 'admin') {
        next();
    } else {
        return res.status(403).json({ 
            error: 'Access denied. admin role required.' 
        });
    }
}
module.exports = requireadmin