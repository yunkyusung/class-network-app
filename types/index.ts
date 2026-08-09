export interface Student {
  id: string;
  name: string;
}

export interface Question {
  id: string;
  text: string;
  type: 'friendship' | 'collaboration';
  maxSelections: number;
}

export interface Response {
  studentId: string;
  answers: {
    questionId: string;
    selectedStudentIds: string[];
  }[];
}

export interface ClassData {
  id: string;
  className: string;
  students: Student[];
  questions: Question[];
  responses: Response[];
}