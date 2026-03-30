const User = require('../model/user');

async function handleAllUsers(req, res) {
    console.log(User);
    const users = await User.find({});
     res.json(users);
}   

 async function handleUserById(req, res) {
    const userId = req.params.id;
    const user = await User.findById(userId);
    if(!user) res.status(404).json({ status: 'error', message: 'User not found' });
     res.json(user);
}     

async function handleCreateUser(req, res) {
    const newUser = req.body;
    const result = await User.create({
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
        job_title: newUser.job_title,
        gender: newUser.gender,
    });
    res.status(201).json({ status: 'success', message: 'User added successfully', data: result });
}

async function handleUpdateUser(req, res) {
    const userId = req.params.id;
    const updatedUser = req.body;
    const user = await User.findByIdAndUpdate(userId, updatedUser, { new: true });
    if (!user) {
        return res.status(404).json({ status: 'error', message: 'User not found' });
    }           
    res.json(user);
}

async function handleDeleteUser(req, res) {
    const userId = req.params.id;
    const user = await User.findByIdAndDelete(userId); 
    if (!user) {
        return res.status(404).json({ status: 'error', message: 'User not found' });
    }
    res.json({ status: 'success', message: 'User deleted successfully' }); 
}         

module.exports = {
    handleAllUsers,
    handleUserById,
    handleCreateUser,
    handleUpdateUser,
    handleDeleteUser
};