import { create } from 'zustand';
import { ClassData, Student, Question, Response } from '@/types';

interface AppState {
  currentClass: ClassData;
  setClassName: (name: string) => void;
  setStudents: (students: Student[]) => void;
  setQuestions: (questions: Question[]) => void;
  addResponse: (response: Response) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentClass: {
    id: 'class-1',
    className: '',
    students: [],
    questions: [
      { id: 'q1', text: '가장 친하다고 생각하는 친구는 누구인가요?', type: 'friendship', maxSelections: 3 },
      { id: 'q2', text: '조별 과제를 함께하고 싶은 친구는 누구인가요?', type: 'collaboration', maxSelections: 3 },
    ],
    responses: [],
  },
  setClassName: (name) =>
    set((state) => ({ currentClass: { ...state.currentClass, className: name } })),
  setStudents: (students) =>
    set((state) => ({ currentClass: { ...state.currentClass, students } })),
  setQuestions: (questions) =>
    set((state) => ({ currentClass: { ...state.currentClass, questions } })),
  addResponse: (response) =>
    set((state) => {
      const filtered = state.currentClass.responses.filter((r) => r.studentId !== response.studentId);
      return {
        currentClass: {
          ...state.currentClass,
          responses: [...filtered, response],
        },
      };
    }),
}));