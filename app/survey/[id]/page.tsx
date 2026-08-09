'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';

export default function SurveyPage() {
  const router = useRouter();
  const { currentClass, addResponse } = useAppStore();
  const [myId, setMyId] = useState('');
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const handleSubmit = () => {
    if (!myId) return alert('본인 이름을 선택해주세요.');
    const formattedAnswers = Object.entries(answers).map(([questionId, selectedStudentIds]) => ({
      questionId, selectedStudentIds
    }));
    addResponse({ studentId: myId, answers: formattedAnswers });
    alert('제출이 완료되었습니다!');
    setMyId('');
    setAnswers({});
  };

  const toggleSelection = (qId: string, targetId: string, max: number) => {
    setAnswers(prev => {
      const current = prev[qId] || [];
      if (current.includes(targetId)) return { ...prev, [qId]: current.filter(id => id !== targetId) };
      if (current.length >= max) { alert(`최대 ${max}명까지만 선택 가능합니다.`); return prev; }
      return { ...prev, [qId]: [...current, targetId] };
    });
  };

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-slate-800 mb-8">{currentClass.className} 관계망 설문</h2>
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-8">
        <div>
          <label className="block font-bold text-lg text-slate-800 mb-4">1. 본인의 이름을 선택하세요</label>
          <select value={myId} onChange={(e) => setMyId(e.target.value)} className="w-full p-4 border rounded-lg outline-none">
            <option value="">-- 내 이름 선택 --</option>
            {currentClass.students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>

        {currentClass.questions.map(q => (
          <div key={q.id} className="pt-6 border-t border-slate-200">
            <label className="block font-bold text-lg text-slate-800 mb-2">{q.text}</label>
            <p className="text-sm text-blue-600 mb-4">(최대 {q.maxSelections}명 선택 가능)</p>
            <div className="grid grid-cols-3 gap-3">
              {currentClass.students.filter(s => s.id !== myId).map(s => {
                const isSelected = (answers[q.id] || []).includes(s.id);
                return (
                  <button key={s.id} onClick={() => toggleSelection(q.id, s.id, q.maxSelections)}
                    className={`p-3 rounded-lg border font-medium transition ${isSelected ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}>
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <button onClick={handleSubmit} className="w-full py-4 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700">제출하기</button>
        <button onClick={() => router.push(`/results/${currentClass.id}`)} className="w-full py-4 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 mt-2">교사용: 분석 결과 보기</button>
      </div>
    </main>
  );
}