'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Student, Response } from '@/types';

export default function CentralityChart({ students, responses }: { students: Student[]; responses: Response[] }) {
  // 각 학생이 선택받은 횟수 계산 (내향 연결 연결도)
  const data = students.map(student => {
    let count = 0;
    responses.forEach(res => {
      res.answers.forEach(ans => {
        if (ans.selectedStudentIds.includes(student.id)) count++;
      });
    });
    return { name: student.name, 지목된횟수: count };
  }).sort((a, b) => b.지목된횟수 - a.지목된횟수);

  return (
    <div className="w-full h-80 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold text-slate-700 mb-4">인기도 (가장 많이 지목된 학생)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="지목된횟수" fill="#4f46e5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}