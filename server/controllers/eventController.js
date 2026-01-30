const Event = require("../models/Event");
const User = require("../models/User");
const { sendStatusMail } = require("./emailService");

exports.actionEvent = async (req, res) => {
  const { status } = req.body;

  const event = await Event.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  ).populate("createdBy");

  // send email to student
  await sendStatusMail(
    event.createdBy.email,
    event.title,
    status
  );

  res.json(event);
};
