const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  const event = await Event.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.json(event);
};

exports.getEvents = async (req, res) => {
  let events;

  if (req.user.role === "student") {
    events = await Event.find({ createdBy: req.user.id });
  } else {
    events = await Event.find();
  }

  res.json(events);
};

exports.actionEvent = async (req, res) => {
  const { status } = req.body;

  const event = await Event.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(event);
};
