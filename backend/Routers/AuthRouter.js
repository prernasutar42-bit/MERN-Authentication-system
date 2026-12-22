
const router = require("express").Router();

// Import controller
const { signup } = require("../Controllers/AuthController");
const { login } = require("../Controllers/AuthController");

// Import validation middleware
const { signupValidation } = require("../Middlewares/Validation");
const { loginValidation } = require("../Middlewares/Validation");


router.post('/login', loginValidation, login);
router.post('/SignUp', signupValidation, signup);

module.exports = router;
