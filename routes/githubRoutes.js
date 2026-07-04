import express from "express";

import {
  analyzeProfile,
  getAllProfiles,
  getProfileByUsername,
  refreshProfile,
  deleteProfile,
  getStatistics
} from "../controllers/githubController.js";
import { validateUsername } from "../validators/githubValidator.js";

const router = express.Router();

router.post(
  "/analyze/:username",
  validateUsername,
  analyzeProfile
);

router.get("/", getAllProfiles);

router.get("/stats", getStatistics);

router.put(
  "/refresh/:username",
  validateUsername,
  refreshProfile
);

router.delete(
  "/:username",
  validateUsername,
  deleteProfile
);

router.get(
  "/:username",
  validateUsername,
  getProfileByUsername
);

export default router;