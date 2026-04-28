const express = require("express");
const router = express.Router();
const registrationController = require("../controller/registrationController");

router.post("/", registrationController.registerUser);
router.get("/:userEmail", registrationController.getUserRegistrations);
router.delete("/:id", registrationController.cancelRegistration);

module.exports = router;
