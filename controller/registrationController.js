const Registration = require("../model/Registration");
const Event = require("../model/Event");

exports.registerUser = async (req, res, next) => {
  try {
    const { userName, userEmail, eventId } = req.body;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ error: "Event not found" });
    const registration = new Registration({ userName, userEmail, eventId });
    await registration.save();
    res.json(registration);
  } catch (error) {
    next(error);
  }
};

exports.getUserRegistrations = async (req, res, next) => {
  try {
    const regs = await Registration.find({ userEmail: req.params.userEmail }).populate("eventId");
    res.json(regs);
  } catch (error) {
    next(error);
  }
};

exports.cancelRegistration = async (req, res, next) => {
  try {
    const reg = await Registration.findByIdAndDelete(req.params.id);
    if (!reg) return res.status(404).json({ error: "Registration not found" });
    res.json({ message: "Registration cancelled" });
  } catch (error) {
    next(error);
  }
};