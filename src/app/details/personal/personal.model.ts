export interface Personal {

  id?: number;          // optional
  userId?: number;      // 👈 make optional

  panNo?: string;
  aadharNo?: string;
  passportNo?: string;
  drivingLicenseNo?: string;

  personalEmail?: string;
  emergencyContactNo?: string;

  currentAddress?: string;
  currentCountry?: string;
  currentState?: string;
  currentCity?: string;
  currentPin?: string;

  sameAsPresent?: boolean;

  permanentAddress?: string;
  permanentCountry?: string;
  permanentState?: string;
  permanentCity?: string;
  permanentPin?: string;
}