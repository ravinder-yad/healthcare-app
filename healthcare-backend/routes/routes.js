const express = require("express");

const router = express.Router();

const controller = require("../controllers/controller");


router.post("/add", controller.addHomePage);

router.get("/", controller.getHomePage);

router.put("/update/:id", controller.updateHomePage);

router.delete("/delete/:id", controller.deleteHomePage);


module.exports = router;