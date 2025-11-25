const express = require('express');
const router = express.Router();
const { createCustom, getCustom, updateCustom , deleteCustom } = require('../controllers/userController.js');
router.post('/', createCustom);
router.get('/', getCustom);
router.patch('/:id', updateCustom);
router.delete('/:id', deleteCustom);
module.exports = router;