const Model = require("../models/model");


// ✅ Add Home Page Data (POST)

exports.addHomePage = async (req, res) => {

    try {

        const data = await Model.create(req.body);

        res.status(201).json({

            success: true,
            message: "Home Page Data Added",
            data

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// ✅ Get Home Page Data (GET)

exports.getHomePage = async (req, res) => {

    try {

        const data = await Model.findOne();

        res.status(200).json({

            success: true,
            data

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};




// ✅ Update Home Page

exports.updateHomePage = async (req, res) => {

    try {

        const update = await Model.findByIdAndUpdate(

            req.params.id,
            req.body,
            { new: true }

        );

        res.status(200).json({

            success: true,
            message: "Home Page Updated",
            update

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};




// ✅ Delete Home Page (Optional)

exports.deleteHomePage = async (req, res) => {

    try {

        await Model.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,
            message: "Deleted Successfully"

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};