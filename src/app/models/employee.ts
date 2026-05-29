export interface Employee {

  id?: number;

  empid: string;

  name: string;

  email: string;

  status?: string;

  // DOJ
  doj?: string;

  // ✅ DOL
  dol?: string;

  departmentId?: number;

  roleId?: number;

  managerEmpId?: string;

  department?: {
    id: number;
    name: string;
  };

  role?: {
    id: number;
    role: string;
  };
}