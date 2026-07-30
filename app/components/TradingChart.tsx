'use client';

import { useEffect, useRef } from 'react';

export default function TradingChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const container = chartContainerRef.current;
    container.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'h-full rounded-2xl border border-gray-800 bg-gradient-to-br from-[#111827] to-[#131722] p-6 flex flex-col justify-between';

    const header = document.createElement('div');
    header.innerHTML = '<div class="text-[11px] uppercase tracking-[0.24em] text-amber-400">模拟行情</div><div class="mt-2 text-xl font-bold text-white">黄金价格趋势</div>';

    const bars = document.createElement('div');
    bars.className = 'mt-4 grid grid-cols-4 gap-2 text-center text-xs text-gray-300';
    bars.innerHTML = [
      ['2400', '支撑'],
      ['2420', '强势'],
      ['2430', '阻力'],
      ['+0.63%', '涨幅'],
    ].map(([value, label]) => `<div class="rounded-xl border border-gray-800 bg-gray-900/70 px-2 py-3"><div class="font-bold text-white">${value}</div><div class="mt-1 text-[11px] text-gray-400">${label}</div></div>`).join('');

    const sparkline = document.createElement('div');
    sparkline.className = 'mt-4 h-24 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3';
    sparkline.innerHTML = '<div class="flex h-full items-end gap-1">' + [48, 58, 54, 72, 68, 80, 76].map((h) => `<div class="flex-1 rounded-t-full bg-gradient-to-t from-emerald-500 to-amber-400" style="height:${h}%"></div>`).join('') + '</div>';

    card.appendChild(header);
    card.appendChild(bars);
    card.appendChild(sparkline);
    container.appendChild(card);

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return <div ref={chartContainerRef} className="w-full h-[400px]" />;
}