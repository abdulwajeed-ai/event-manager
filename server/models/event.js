const mongoose =   require('mongoose');

const eventSchema = new mongoose.Schema({
    title: String,
    description: String,
    date: String,
    department: String,
    status: {
        type: String,
        default: 'Pending',
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})
module.exports = mongoose.model('Event', eventSchema);