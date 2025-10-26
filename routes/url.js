const express = require("express");
const {handleGeneateNewShortURL} = require('../controllers/url');
const router = express.Router();

router.post('/',handleGeneateNewShortURL);

module.exports = router;