const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema (
    {
        name:{
            type: String,
            required: true,
        },
          email: {type:String, required:true, unique:true},
        
         phonenumber:{
            type: Number,
            required: true,
        },
        
    

    },
    {timestamps: true}
);
module.exports = mongoose.model("Task", TaskSchema);