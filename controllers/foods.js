// controllers/foods.js

const express = require('express');
const router = express.Router();

const User = require('../models/user.js');

// PANTRY HOME
router.get('/', async (req, res) => {
    try {
        const user = await User.findById(req.session.user._id);
        if (!user) return res.send('User not found!');
        const foods = user.pantry || [];
        res.render('foods/index', { user, foods });
    } catch (error) {
        console.log(error);
        res.send('Error loading pantry.');
        res.redirect('/');
    }
});

// RENDER NEW FOOD FORM
router.get('/new', async (req, res) => {
    console.log(req.session.user);
    try {
        const user = await User.findById(req.session.user._id);
        if (!user) return res.send('User not found!');
        res.render('new', { user });
    } catch (error) {
        console.log(error);
        res.send('Error loading form.');
        res.redirect('/');
    }
});
// CREATE FOOD
router.post('/', async (req, res) => {
    try {
        const currentUser = await User.findById(req.session.user._id);
        if (!currentUser) return res.send('User not found!');
        currentUser.pantry.push(req.body);
        await currentUser.save();
        res.redirect(`/users/${currentUser}/foods`); // redirect to pantry index
    } catch (error) {
        console.log(error);
        res.send('Error adding food.');
        res.redirect('/');
    }
});


// DELETE ROUTE
router.delete('/:foodId', async (req,res)=>{
    try {
        const user = await User.findById(req.session.user._id);
        await user.pantry.id(req.params.foodId).deleteOne();
        await user.save();
        res.redirect(`/users/${req.session.user._id}/foods`);
    } catch (error) {
        console.log(error);
        res.redirect('/');
    }
})

// RENDER EDIT FORM
router.get('/:foodId/edit', async (req,res)=>{
    try {
        const user = await User.findById(req.session.user._id);
        if (!user) return res.send('User not found!');
        const food = user.pantry.id(req.params.foodId);
    if (!food) return res.send('Food not found!');
        res.render('edit', { user, food });
    } catch (error) {
        console.log(error);
        res.send('Error loading form.');
        res.redirect('/');
    }

})

// UPDATE ROUTE
router.put('/:foodId', async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id);
    const food = user.pantry.id(req.params.foodId);
    food.set(req.body);
    await user.save();
    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.log(err);
    res.redirect('/');
  }
});



router.get('/', (req, res) => {
  res.render('foods/index.ejs');
});
 

module.exports = router;
