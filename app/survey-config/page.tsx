'use client';

import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';

export default function SurveyConfigPage() {
  const router = useRouter();
  const { currentClass } = useAppStore();

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-slate-800 mb-8">2단계: 설문 문항 확인</h2>
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <p className="text-slate-600">현재 기본 제공되는 질문 항목입니다. (추후 질문 추가 기능 확장 가능)</p>
        {currentClass.questions.map((q, idx) => (
          <div key={q.id} className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="font-bold text-blue-600">질문 {idx + 1}.</span> {q.text}
            <div className="text-sm text-slate-500 mt-2">최대 선택 가능 인원: {q.maxSelections}명</div>
          </div>
        ))}
        <button onClick={() => router.push(`/survey/${currentClass.id}`)}
          className="w-full py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 mt-6">
          설문 실시 페이지 열기 →
        </button>
      </div>
    </main>
  );
}