const mongoose = require("mongoose");

const homePageSchema = new mongoose.Schema({

    hero: {
        title: String,
        subtitle: String,
        description: String,
        image: String,
        buttonText: String
    },

    whyChooseUs: [
        {
            title: String,
            description: String,
            icon: String
        }
    ],

    doctors: [
        {
            name: String,
            specialization: String,
            experience: String,
            image: String,
            rating: Number
        }
    ],

    specialties: [
        {
            name: String,
            description: String,
            icon: String
        }
    ],

    testimonials: [
        {
            patientName: String,
            review: String,
            rating: Number,
            image: String
        }
    ],

    blogs: [
        {
            title: String,
            description: String,
            image: String,
            author: String,
            date: String
        }
    ],

    emergencyContact: {
        phone: String,
        email: String,
        address: String,
        ambulanceNumber: String
    },

    footer: {
        about: String,
        email: String,
        phone: String,
        address: String
    }

}, { timestamps: true });

module.exports = mongoose.model("HomePage", homePageSchema);