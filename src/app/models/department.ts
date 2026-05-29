// src/app/models/department.ts
export interface Department {
  id?: number;
  depcode: string;
  name: string;
  description: string;
}


export type NewDepartment = Omit<Department, 'id'>;


