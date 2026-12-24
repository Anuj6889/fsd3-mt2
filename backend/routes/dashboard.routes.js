import { Router } from "express";
import dashboard from "../controllers/dashboard.controller.js";
export default Router().get("/", dashboard);
