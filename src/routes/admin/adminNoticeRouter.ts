import { Router } from "express";

const router = Router();

router.post("/", adminNoticeController.createNotece);
export default router;