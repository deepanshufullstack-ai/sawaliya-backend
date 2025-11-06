import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Borrower } from "../entity/Borrower";

const borrowerRepo = () => AppDataSource.getRepository(Borrower);

export const createBorrower = async (req: Request, res: Response) => {
  try {
    const {
      title,
      firstName,
      middleName,
      lastName,
      branch,
      gender,
      dob,
      occupation,
      aadharNumber,
      education,
      mobile,
      alternateMobile,
      houseNo,
      colony,
      village,
      tehsil,
      district,
      country,
      state,
      city,
      fullAddress,
      landmark,
      distance,
      familyMembers,
      workingStatus,
      caste,
      religion,
      houseType,
      creditScore,
      loanOfficer,
      occupationAddress,
      borrowerDescription,
      nomineeFullName,
      relationWithBorrower,
      nomineeAge,
      nomineeOccupation,
      nomineeOccupationAddress,
      nomineeHomeAddress,
      nomineeLandmark,
      nomineePrimaryMobile,
      nomineeSecondMobile,
    } = req.body;

    if (
      !title ||
      !firstName ||
      !middleName ||
      !lastName ||
      !branch ||
      !gender ||
      !dob ||
      !occupation ||
      !aadharNumber ||
      !education ||
      !mobile ||
      !alternateMobile ||
      !houseNo ||
      !colony ||
      !village ||
      !tehsil ||
      !district ||
      !country ||
      !state ||
      !city ||
      !fullAddress ||
      !landmark ||
      !distance ||
      !familyMembers ||
      !workingStatus ||
      !caste ||
      !religion ||
      !houseType ||
      !creditScore ||
      !loanOfficer ||
      !occupationAddress ||
      !borrowerDescription ||
      !nomineeFullName ||
      !relationWithBorrower ||
      !nomineeAge ||
      !nomineeOccupation ||
      !nomineeOccupationAddress ||
      !nomineeHomeAddress ||
      !nomineeLandmark ||
      !nomineePrimaryMobile ||
      !nomineeSecondMobile
    ) {
      return res
        .status(400)
        .json({ message: "fullName, email and contact are required" });
    }

    const existing = await borrowerRepo().findOneBy({ firstName });
    if (existing)
      return res.status(409).json({ message: "Email already exists" });

    const files: any = req.files || {};
    const borrowerPhoto = files.borrowerPhoto?.[0]?.filename || null;
    const aadhaarFront = files.aadhaarFront?.[0]?.filename || null;
    const aadhaarBack = files.aadhaarBack?.[0]?.filename || null;
    const panCard = files.panCard?.[0]?.filename || null;
    const voterId = files.voterId?.[0]?.filename || null;
    const cancelledCheque = files.cancelledCheque?.[0]?.filename || null;
    const nomineePhoto = files.nomineePhoto?.[0]?.filename || null;
    const nomineeAadhaarFront =
      files.nomineeAadhaarFront?.[0]?.filename || null;
    const nomineeAadhaarBack = files.nomineeAadhaarBack?.[0]?.filename || null;
    const nomineePanCard = files.nomineePanCard?.[0]?.filename || null;
    const nomineeVoterId = files.nomineeVoterId?.[0]?.filename || null;
    const nomineeCancelledCheque =
      files.nomineeCancelledCheque?.[0]?.filename || null;

    const borrower = borrowerRepo().create({
      title,
      firstName,
      middleName,
      lastName,
      branch,
      gender,
      dob,
      occupation,
      aadharNumber,
      education,
      mobile,
      alternateMobile,
      houseNo,
      colony,
      village,
      tehsil,
      district,
      country,
      state,
      city,
      fullAddress,
      landmark,
      distance,
      familyMembers,
      workingStatus,
      caste,
      religion,
      houseType,
      creditScore,
      loanOfficer,
      occupationAddress,
      borrowerDescription,
      nomineeFullName,
      relationWithBorrower,
      nomineeAge,
      nomineeOccupation,
      nomineeOccupationAddress,
      nomineeHomeAddress,
      nomineeLandmark,
      nomineePrimaryMobile,
      nomineeSecondMobile,
      borrowerPhoto,
      aadhaarFront,
      aadhaarBack,
      panCard,
      voterId,
      cancelledCheque,
      nomineePhoto,
      nomineeAadhaarFront,
      nomineeAadhaarBack,
      nomineePanCard,
      nomineeVoterId,
      nomineeCancelledCheque,
    });

    await borrowerRepo().save(borrower);

    return res.status(201).json(borrower);
  } catch (err: any) {
    console.error(err);
    return res
      .status(500)
      .json({ message: err.message || "Internal server error" });
  }
};

export const getBorrower = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const borrower = await borrowerRepo().findOneBy({ id });
    if (!borrower)
      return res.status(404).json({ message: "Borrower not found" });
    return res.json(borrower);
  } catch (err: any) {
    console.error(err);
    return res
      .status(500)
      .json({ message: err.message || "Internal server error" });
  }
};

export const listBorrowers = async (_req: Request, res: Response) => {
  try {
    const all = await borrowerRepo().find({ order: { createdAt: "DESC" } });
    return res.json(all);
  } catch (err: any) {
    console.error(err);
    return res
      .status(500)
      .json({ message: err.message || "Internal server error" });
  }
};

export const updateBorrower = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const borrowerRepository = borrowerRepo();

    const borrower = await borrowerRepository.findOneBy({ id });
    if (!borrower) {
      return res.status(404).json({ message: "Borrower not found" });
    }

    const updates = req.body;

    const files: any = req.files || {};
    const borrowerPhoto =
      files.borrowerPhoto?.[0]?.filename || borrower.borrowerPhoto;
    const aadhaarFront =
      files.aadhaarFront?.[0]?.filename || borrower.aadhaarFront;
    const aadhaarBack =
      files.aadhaarBack?.[0]?.filename || borrower.aadhaarBack;
    const panCard = files.panCard?.[0]?.filename || borrower.panCard;
    const voterId = files.voterId?.[0]?.filename || borrower.voterId;
    const cancelledCheque =
      files.cancelledCheque?.[0]?.filename || borrower.cancelledCheque;

    const nomineePhoto =
      files.nomineePhoto?.[0]?.filename || borrower.nomineePhoto;
    const nomineeAadhaarFront =
      files.nomineeAadhaarFront?.[0]?.filename || borrower.nomineeAadhaarFront;
    const nomineeAadhaarBack =
      files.nomineeAadhaarBack?.[0]?.filename || borrower.nomineeAadhaarBack;
    const nomineePanCard =
      files.nomineePanCard?.[0]?.filename || borrower.nomineePanCard;
    const nomineeVoterId =
      files.nomineeVoterId?.[0]?.filename || borrower.nomineeVoterId;
    const nomineeCancelledCheque =
      files.nomineeCancelledCheque?.[0]?.filename ||
      borrower.nomineeCancelledCheque;

    borrowerRepository.merge(borrower, {
      ...updates,
      borrowerPhoto,
      aadhaarFront,
      aadhaarBack,
      panCard,
      voterId,
      cancelledCheque,
      nomineePhoto,
      nomineeAadhaarFront,
      nomineeAadhaarBack,
      nomineePanCard,
      nomineeVoterId,
      nomineeCancelledCheque,
    });

    await borrowerRepository.save(borrower);

    return res.status(200).json({
      message: "Borrower updated successfully",
      borrower,
    });
  } catch (err: any) {
    console.error(err);
    return res
      .status(500)
      .json({ message: err.message || "Internal server error" });
  }
};

export const changeBorrowerStatus = async (req: Request, res: Response) => {
  try {
    const { id, status } = req.params;
    const borrowerRepository = borrowerRepo();

    const borrower = await borrowerRepository.findOne({ where: { id } });
    if (!borrower) {
      return res.status(404).json({ message: "Borrower not found" });
    }

    borrower.status = status;
    await borrowerRepository.save(borrower);

    return res.status(200).json({
      message: `Borrower status updated to '${status}' successfully.`,
      borrower,
    });
  } catch (error) {
    console.error("Error updating borrower status:", error);
    return res.status(500).json({
      message: "Failed to update borrower status",
      error,
    });
  }
};
