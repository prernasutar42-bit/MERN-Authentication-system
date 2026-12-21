const router = require("express").Router();
router.post('/login',(req,res)=>{
    res.send('login Success');
});

router.post('/SignUp',(req,res)=>{
    res.send('SignUp Success');
});

module.exports = router;