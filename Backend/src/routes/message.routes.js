import { express } from "express";
import route from "./auth.route";
import { protectRoute } from "../middlewares/auth.middleware";
import {
  getMessages,
  getUsersForSidebar,
} from "../controllers/message.controller";

const router = express.Router();

router.get("/users", protectRoute, getUsersForSidebar);
router.get("/:id", protectRoute, getMessages);

router.post("/send/:id", protectRoute, getUsersForSidebar);
router.get("/:id", protectRoute, getMessages);

export default router;
