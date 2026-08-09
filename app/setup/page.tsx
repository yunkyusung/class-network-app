'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';

export default function SetupPage() {
  const router = useRouter();
  const { currentClass, setClassName, setStudents } = useAppStore();
  const [name, setName] = useState(currentClass.className);
  const [rawText, setRawText] = useState(currentClass.students.map((s) => s.name).join('\n'));

  const handleSave = () => {
    const parsedStudents = rawText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((s, idx) => ({ id: `s-${idx + 1}`, name: s }));

    setClassName(name);
    setStudents(parsedStudents);
    router.push('/survey-config');
  };

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-slate-800 mb-8">1단계: 학급 및 명단 설정</h2>
      <div className="space-y-6 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">학급명</label>
          <input type="text" placeholder="예: 3학년 1반" value={name} onChange={(e) => setName(e.target.value)}
            className="w-full p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">학생 명단 일괄 입력 (엔터로 구분)</label>
          <textarea rows={8} placeholder={`김철수\n이영희\n박민수`} value={rawText} onChange={(e) => setRawText(e.target.value)}
            className="w-full p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <button onClick={handleSave} className="w-full py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700">
          다음: 설문 구성 설정하기 →
        </button>
      </div>
    </main>
  );
}