import { Router } from "express";
import {
  createAccount,
  deposit,
  withdraw,
  getAccount,
  deleteAccount,
} from "../controllers/account.controller";

const router = Router();

router.post("/", createAccount);
router.post("/:id/deposit", deposit);
router.post("/:id/withdraw", withdraw);
router.get("/:id", getAccount);
router.delete("/:id", deleteAccount);

export default router;