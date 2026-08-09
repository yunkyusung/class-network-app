import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-xl bg-white p-10 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-4">🏫 학급 관계 네트워크 분석</h1>
        <p className="text-slate-600 mb-8 text-lg">
          학생들 간의 긍정적인 상호작용과 숨겨진 관계망을 시각화하여 더 나은 학급 공동체를 만드세요.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/setup" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition">
            🚀 새 분석 시작하기
          </Link>
          <Link href="/results/class-1" className="px-8 py-4 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition">
            📊 결과 바로보기
          </Link>
        </div>
      </div>
    </main>
  );
}