'use client';

import { useAppStore } from '@/lib/store';
import NetworkGraph from '@/components/NetworkGraph';
import CentralityChart from '@/components/CentralityChart';

export default function ResultsPage() {
  const { currentClass } = useAppStore();

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">{currentClass.className} 분석 결과</h2>
      <p className="text-slate-600 mb-8">현재까지 제출된 응답을 바탕으로 시각화된 학급 네트워크입니다.</p>
      
      <div className="space-y-8">
        <section>
          <h3 className="text-xl font-bold text-slate-700 mb-4">🔗 소셜 네트워크 맵</h3>
          <NetworkGraph students={currentClass.students} responses={currentClass.responses} />
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-700 mb-4">📊 중심성 통계</h3>
          <CentralityChart students={currentClass.students} responses={currentClass.responses} />
        </section>
      </div>
    </main>
  );
}