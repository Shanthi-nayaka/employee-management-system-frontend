export interface Snapshot {

  id?: number;

  // Basic Information
  firstName?: string;
  middleName?: string;
  lastName?: string;
  gender?: string;
  bloodGroup?: string;
  dateOfBirth?: string;
  nationality?: string;

  // Employment Details
  employeeId?: string;
  dateOfJoining?: string;
  employmentType?: string;
  employmentStatus?: string;
  dateOfConfirmation?: string;

  // Organization Details
  company?: string;
  businessUnit?: string;
  department?: string;
  designation?: string;
  reportingManager?: string;
}
