const router = require(express.Router());
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const {
    createEvent,
    getEvents,
    actionEvent
} = require("../controllers/eventController");
router.post("/", auth, role("Student"), createEvent);
router.get("/", auth, getEvents);
router.post("/:id/action", auth, role("Hod", "Dean"), actionEvent);
module.exports = router;