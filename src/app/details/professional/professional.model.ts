export interface Professional {

  id?: number;
  userId?: number;

  // ===== WORK EXPERIENCE =====
  isFresher?: boolean;

  companyName?: string;
  role?: string;
  fromDate?: string;
  toDate?: string;

  // ===== EDUCATION =====
  qualification?: string;
  specialization?: string;
  qualificationType?: string;
  yearOfStarting?: number;
  yearOfPassing?: number;
  universityBoard?: string;
  collegeSchool?: string;
  grade?: string;
}