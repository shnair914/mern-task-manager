const User = require('../models/User');
const Notes = require('../models/Note');
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');

// @desc Get all users
// @route Get /users
// @access Private
const getAllUsers = asyncHandler(async(req, res) => {
    const foundUsers = await User.find().select('-password').lean();
    if(!foundUsers?.length){
        return res.status(400).json({message: "No users found"});
    }
    res.json(foundUsers);
})

// @desc Create new user
// @route Post /users
// @access Private
const createUser = asyncHandler(async(req, res) => {
    const { username, password, roles } = req.body;
    if(!username || !password || !Array.isArray(roles) || !roles.length){
        return res.status(400).json({message: "All fields are required"});
    }
    const checkIfUserExists = await User.findOne({username}).collation({locale: 'en', strength: 2}).lean().exec();
    if(checkIfUserExists){
        return res.status(409).json({message: "Username already exists"});
    }
    // const rolesOptions = ['Employee', 'Manager', 'Admin'];
    // if(!rolesOptions.includes(roles)){
    //     return res.status(400).json({message: "Role type is not valid"});
    // }
    const hashedPassword = await bcrypt.hash(password, 10);
    // const userObject = (!Array.isArray(roles) || !roles.length)
    //         ? { username, "password": hashedPassword}
    //         : 

    const newUser = await User.create({ username, "password": hashedPassword, roles});
    await newUser.save();
    res.status(201).json();
})  

// @desc Update new user
// @route Patch /users
// @access Private
const updateUser = asyncHandler(async(req, res) => {
    const { id, username, roles, active, password } = req.body;
    if(!id || !username || !Array.isArray(roles) || !roles.length || typeof(active) !== 'boolean'){
        return res.status(400).json({message: "All fields required"});
    }
    const user = await User.findById(id).exec();
    if(!user){
        return res.status(400).json({message: `The user with id ${id} does not exist`});
    }

    const duplicate = await User.findOne({username}).collation({ locale: 'en', strength: 2}).lean().exec();
    if(duplicate && duplicate?._id.toString() !== id){
        return res.status(409).json({message: "Username already exists"});
    }

    user.username = username;
    user.roles = roles;
    user.active = active;

    if(password){
        const updatedPassword = bcrypt.hash(password, 10);
        user.password = updatedPassword;
    }

    const updatedUser = await user.save();
    res.json({message: `${updatedUser.username} updated`});

})

// @desc Delete new user
// @route Delete /users
// @access Private
const deleteUser = asyncHandler(async(req, res) => {
    const { id } = req.body;
    if(!id){
        return res.status(400).json({message: "Username does not exist"});
    }

    const note = await Notes.findOne({ user: id}).lean().exec();
    if(note){
        return res.status(400).json({message: "The user has assigned notes and can't be deleted"});
    }

    const user = await User.findById(id).exec();
    if(!user){
        return res.status(400).json({message: "User does not exist"});
    }

    const deletedUser = await User.findByIdAndDelete(id);
    res.status(200).json({message: `Username ${deletedUser.username} successfully deleted`});
   
})

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser
};