import { Router } from "express";
import {
  changeBorrowerStatus,
  createBorrower,
  getBorrower,
  listBorrowers,
  updateBorrower,
} from "../controllers/borrower.controller";
import { upload } from "../middleware/upload";

const router = Router();

router.post(
  "/",
  upload.fields([
    { name: "borrowerPhoto", maxCount: 1 },
    { name: "aadhaarFront", maxCount: 1 },
    { name: "aadhaarBack", maxCount: 1 },
    { name: "panCard", maxCount: 1 },
    { name: "voterId", maxCount: 1 },
    { name: "cancelledCheque", maxCount: 1 },
    { name: "nomineePhoto", maxCount: 1 },
    { name: "nomineeAadhaarFront", maxCount: 1 },
    { name: "nomineeAadhaarBack", maxCount: 1 },
    { name: "nomineePanCard", maxCount: 1 },
    { name: "nomineeVoterId", maxCount: 1 },
    { name: "nomineeCancelledCheque", maxCount: 1 },
  ]),
  createBorrower
);

router.get("/", listBorrowers);
router.get("/:id", getBorrower);

router.put(
  "/:id",
  upload.fields([
    { name: "borrowerPhoto" },
    { name: "aadhaarFront" },
    { name: "aadhaarBack" },
    { name: "panCard" },
    { name: "voterId" },
    { name: "cancelledCheque" },
    { name: "nomineePhoto" },
    { name: "nomineeAadhaarFront" },
    { name: "nomineeAadhaarBack" },
    { name: "nomineePanCard" },
    { name: "nomineeVoterId" },
    { name: "nomineeCancelledCheque" },
  ]),
  updateBorrower
);

router.patch("/:id/status/:status", changeBorrowerStatus);
export default router;
