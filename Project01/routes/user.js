const express = require('express');
const User = require('../model/user');
const {handleAllUsers} = require('../controllers/user');
const {handleUserById} = require('../controllers/user');
const {handleCreateUser} = require('../controllers/user');
const {handleUpdateUser} = require('../controllers/user');
const {handleDeleteUser} = require('../controllers/user');
const router = express.Router();

router.get('/', handleAllUsers);
router.get('/:id', handleUserById);
router.post('/', handleCreateUser);
router.put('/:id', handleUpdateUser);
router.delete('/:id', handleDeleteUser);    



module.exports = router;
// router.get('/api/users/:id', async (req, res) => {
//     const userId = req.params.id;
//     const user = await User.findById(userId);
//     if(!user) res.status(404).json({ status: 'error', message: 'User not found' });
//      res.json(user);
// });


// router.post('/api/users', async (req, res) => {
//     const newUser = req.body;
//     const id = users.length + 1;
//     newUser.id = id;
//     console.log(newUser);
//     users.push(newUser);
//     const result = await User.create({
//         first_name: newUser.first_name,
//         last_name: newUser.last_name,
//         email: newUser.email,
//         job_title: newUser.job_title,
//         gender: newUser.gender,
//     });     
//     console.log(result);
//      res.status(201).json({ status: 'success', message: 'User added successfully : ' + newUser.id });
// });


// router.put('/api/users/:id', async (req, res) => {
//     const userId = req.params.id;
//     const updatedUser = req.body;
//     const user = await User.findByIdAndUpdate(userId, updatedUser, { new: true });
//     if (!user) {
//         return res.status(404).json({ status: 'error', message: 'User not found' });
//     }
//     res.json(user);
// });

