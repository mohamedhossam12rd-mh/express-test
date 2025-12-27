const express = require('express');
const router = express.Router();

const userController = require("../Controllers/UserControllers")

router.get('/',userController.FindAll);

router.get('/:id', userController.FindOne);
router.post('/', userController.Create);
router.put('/:id',userController.Updateuser);
router.delete('/:id', userController.removeUser);

module.exports = router;
