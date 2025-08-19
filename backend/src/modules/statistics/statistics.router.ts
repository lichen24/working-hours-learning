import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { statisticsController } from "./statistics.controller"

export const statisticsRouter = express.Router()

// Fetch count of users available for a project
statisticsRouter.get(
  "/dashboard/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  statisticsController.getDashboardStatistics
)

// Fetch Resource page data
statisticsRouter.get(
  "/resource-page",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  statisticsController.getResourcePageData
)
