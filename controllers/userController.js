const mongoose = require("mongoose");
const customModel = require( "../models/customModel");

// To create a task post
const createCustom = async  (req, res) => {
    const {name,email,phonenumber} = req.body;
    try { 
        const custom = await customModel.create({name,email,phonenumber});
        res.status(201).json(custom);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

// To get all tasks get
const getCustom = async (req, res) => {
    try {
        const custom = await customModel.find({});
        res.status(201).json(custom);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

//To Get a update task - patch
const updateCustom = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: "Customer not found" });

    }
    try{
        const custom = await customModel.findByIdAndUpdate({
            _id:id
        },
        {
            ...req.body
        },
    { new: true });
        res.status(201).json(custom);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

//DELETE a task - delete
const deleteCustom = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: "Customer not found" });
    }
    try {
        const custom = await customModel.findByIdAndDelete(id);
            res.status(201).json(custom);
        }
     catch (error) {
        res.status(500).json({error: error.message});
    }

        };




module.exports = {createCustom, getCustom, updateCustom , deleteCustom};