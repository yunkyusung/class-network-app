'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Student, Response } from '@/types';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  name: string;
}
interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
}

export default function NetworkGraph({ students, responses }: { students: Student[]; responses: Response[] }) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current || students.length === 0) return;

    const width = 800;
    const height = 500;
    const nodes: Node[] = students.map((s) => ({ id: s.id, name: s.name }));
    const links: Link[] = [];

    responses.forEach((res) => {
      res.answers.forEach((ans) => {
        ans.selectedStudentIds.forEach((targetId) => {
          links.push({ source: res.studentId, target: targetId });
        });
      });
    });

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const simulation = d3
      .forceSimulation<Node>(nodes)
      .force('link', d3.forceLink<Node, Link>(links).id((d) => d.id).distance(120))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g').selectAll('line').data(links).enter().append('line')
      .attr('stroke', '#94a3b8').attr('stroke-width', 2).attr('marker-end', 'url(#arrowhead)');

    // 화살표 마커 추가 (방향성 표시)
    svg.append('defs').append('marker')
      .attr('id', 'arrowhead')
      .attr('viewBox', '-0 -5 10 10')
      .attr('refX', 25)
      .attr('refY', 0)
      .attr('orient', 'auto')
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .append('path')
      .attr('d', 'M 0,-5 L 10 ,0 L 0,5')
      .attr('fill', '#94a3b8');

    const node = svg.append('g').selectAll('g').data(nodes).enter().append('g');

    node.append('circle').attr('r', 20).attr('fill', '#3b82f6');
    node.append('text').text((d) => d.name).attr('text-anchor', 'middle').attr('dy', 5).attr('fill', '#fff').attr('font-size', '12px').attr('font-weight', 'bold');

    simulation.on('tick', () => {
      link
        .attr('x1', (d) => (d.source as Node).x!)
        .attr('y1', (d) => (d.source as Node).y!)
        .attr('x2', (d) => (d.target as Node).x!)
        .attr('y2', (d) => (d.target as Node).y!);
      node.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });
  }, [students, responses]);

  return (
    <div className="w-full flex justify-center bg-white p-4 rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
      <svg ref={svgRef} width={800} height={500} aria-label="네트워크 그래프" />
    </div>
  );
}