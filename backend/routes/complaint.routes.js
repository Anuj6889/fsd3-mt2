import { Router } from "express";
import { create, list, single } from "../controllers/complaint.controller.js";
const router = Router();
router.route("/").get(list).post(create);
router.route("/:id").get(single).put(single).delete(single);
export default router;
