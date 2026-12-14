function errorhandler(err,req,res,next){console.error(err)
if(err.status===400)
    return res.status(400).json({error:'bad server request'})
res.status(500).json({ error: 'server error '})
}

module.exports = errorhandler