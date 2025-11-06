import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

// export enum BorrowerStatus {
//   PENDING = "pending",
//   ACTIVE = "active",
//   COMPLETED = "completed",
// }

@Entity()
export class Borrower {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ nullable: true }) title?: string;
  @Column({ nullable: true }) firstName?: string;
  @Column({ nullable: true }) middleName?: string;
  @Column({ nullable: true }) lastName?: string;

  @Column({ nullable: true }) branch?: string;
  @Column({ nullable: true }) gender?: string;
  @Column({ nullable: true }) dob?: string;
  @Column({ nullable: true }) occupation?: string;

  @Column({ nullable: true }) aadharNumber?: string;
  @Column({ nullable: true }) education?: string;
  @Column({ nullable: true }) mobile?: string;
  @Column({ nullable: true }) alternateMobile?: string;

  @Column({ nullable: true }) houseNo?: string;
  @Column({ nullable: true }) colony?: string;
  @Column({ nullable: true }) village?: string;
  @Column({ nullable: true }) tehsil?: string;
  @Column({ nullable: true }) district?: string;
  @Column({ nullable: true }) country?: string;
  @Column({ nullable: true }) state?: string;
  @Column({ nullable: true }) city?: string;
  @Column({ nullable: true }) fullAddress?: string;
  @Column({ nullable: true }) landmark?: string;
  @Column({ nullable: true }) distance?: string;

  @Column({ nullable: true }) familyMembers?: string;
  @Column({ nullable: true }) workingStatus?: string;
  @Column({ nullable: true }) caste?: string;
  @Column({ nullable: true }) religion?: string;
  @Column({ nullable: true }) houseType?: string;

  @Column({ nullable: true }) creditScore?: string;
  @Column({ nullable: true }) loanOfficer?: string;
  @Column({ nullable: true }) occupationAddress?: string;
  @Column({ nullable: true }) borrowerDescription?: string;

  @Column({ nullable: true }) borrowerPhoto?: string;
  @Column({ nullable: true }) aadhaarFront?: string;
  @Column({ nullable: true }) aadhaarBack?: string;
  @Column({ nullable: true }) panCard?: string;
  @Column({ nullable: true }) voterId?: string;
  @Column({ nullable: true }) cancelledCheque?: string;

  @Column({ nullable: true }) nomineeFullName?: string;
  @Column({ nullable: true }) relationWithBorrower?: string;
  @Column({ nullable: true }) nomineeAge?: string;
  @Column({ nullable: true }) nomineeOccupation?: string;
  @Column({ nullable: true }) nomineeOccupationAddress?: string;
  @Column({ nullable: true }) nomineeHomeAddress?: string;
  @Column({ nullable: true }) nomineeLandmark?: string;
  @Column({ nullable: true }) nomineePrimaryMobile?: string;
  @Column({ nullable: true }) nomineeSecondMobile?: string;

  @Column({ nullable: true }) nomineePhoto?: string;
  @Column({ nullable: true }) nomineeAadhaarFront?: string;
  @Column({ nullable: true }) nomineeAadhaarBack?: string;
  @Column({ nullable: true }) nomineePanCard?: string;
  @Column({ nullable: true }) nomineeVoterId?: string;
  @Column({ nullable: true }) nomineeCancelledCheque?: string;

  // @Column({
  //   type: "enum",
  //   enum: BorrowerStatus,
  //   default: BorrowerStatus.PENDING,
  // })
  // status!: BorrowerStatus;

  @Column({ nullable: true, default: "Pending" }) status?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
