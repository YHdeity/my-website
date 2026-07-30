'use client';

import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart2,
  Brain,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coins,
  Filter,
  Menu,
  Newspaper,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import TradingChart from './components/TradingChart';

type ViewMode = 'saas' | 'terminal';
type RiskMode = 'conservative' | 'balanced' | 'aggressive';

type Diagnosis = {
  title: string;
  direction: string;
  winRate: number;
  stopLoss: string;
  takeProfit: string;
  summary: string;
};

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('saas');
  const [selectedNewsFilter, setSelectedNewsFilter] = useState('all');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [diagnosticQuery, setDiagnosticQuery] = useState('XAUUSD 现货黄金');
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [principal, setPrincipal] = useState(12000);
  const [riskBias, setRiskBias] = useState(60);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [liveIndex, setLiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLiveIndex((value) => (value + 1) % 3);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setUploadedImage(url);
    setIsAnalyzing(true);
    setAnalysisResult('正在识别支撑位、阻力位与形态...');

    window.setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult(`已识别 ${file.name}，重点关注 2400 与 2430。`);
    }, 1500);
  };

  const handleDiagnosis = () => {
    setIsScanning(true);
    setDiagnosis(null);

    window.setTimeout(() => {
      const lowerQuery = diagnosticQuery.toLowerCase();
      let summary = 'AI 检测到强势回调，建议等待确认突破后再入场。';
      let direction = '温和看多';
      let winRate = 88;
      let stopLoss = '$2,395';
      let takeProfit = '$2,435';

      if (lowerQuery.includes('aapl')) {
        direction = '看多';
        winRate = 82;
        stopLoss = '$195';
        takeProfit = '$210';
        summary = '苹果持续站稳关键均线，资金流与量能同步偏强。';
      } else if (lowerQuery.includes('btc')) {
        direction = '观望';
        winRate = 74;
        stopLoss = '$64,500';
        takeProfit = '$68,500';
        summary = '波动率仍偏高，建议先确认方向再重仓。';
      } else {
        direction = '看多';
        winRate = 88;
        stopLoss = '$2,395';
        takeProfit = '$2,435';
        summary = '黄金价格站稳支撑，消息面与技术面同步偏强。';
      }

      setDiagnosis({
        title: `${diagnosticQuery} 的 AI 诊断结果`,
        direction,
        winRate,
        stopLoss,
        takeProfit,
        summary,
      });
      setIsScanning(false);
    }, 1300);
  };

  const modeConfig = useMemo(
    () => ({
      conservative: { label: '保守', multiplier: 0.012, riskReduction: 62, modeText: '稳守节奏' },
      balanced: { label: '稳健', multiplier: 0.021, riskReduction: 72, modeText: '最优平衡' },
      aggressive: { label: '激进', multiplier: 0.032, riskReduction: 58, modeText: '高波动执行' },
    }),
    []
  );

  const riskMode: RiskMode = riskBias < 35 ? 'conservative' : riskBias < 70 ? 'balanced' : 'aggressive';
  const selectedMode = modeConfig[riskMode];
  const monthlyMin = Math.round(principal * (selectedMode.multiplier - 0.004));
  const monthlyMax = Math.round(principal * (selectedMode.multiplier + 0.008));

  const liveSignals = [
    '20 分钟前：XAUUSD $2400 做多已触发止盈，盈亏比 1:3.2',
    '35 分钟前：AAPL 反弹信号已出，AI 建议保留多头',
    '52 分钟前：BTC 震荡收敛，AI 推荐观望等待确认',
  ];

  const newsItems = [
    { type: 'bull', title: '美联储官员释放鸽派信号，降息预期再升', impact: '高利多', time: '10 分钟前' },
    { type: 'bull', title: '地缘局势不确定性上升，避险资金持续流入黄金', impact: '中利多', time: '35 分钟前' },
    { type: 'bear', title: '美国初请失业金低于预期，美元指数强势反弹', impact: '低利空', time: '2 小时前' },
  ];

  const quickTags = ['XAUUSD 现货黄金', 'BTC/USD', 'EUR/USD', 'AAPL'];

  const jumpTo = (sectionId: string) => {
    setMobileNavOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-gray-100 flex flex-col font-sans select-none">
      <header className="sticky top-0 z-50 border-b border-gray-800/80 bg-[#131722]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <button onClick={() => jumpTo('hero')} className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 p-2 text-black shadow-lg shadow-amber-500/20">
              <Zap size={20} className="fill-current" />
            </div>
            <div className="text-left">
              <div className="text-lg font-black tracking-wide text-white">GoldMind AI</div>
              <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-emerald-400">SYSTEM ONLINE</div>
            </div>
          </button>

          <div className="hidden items-center gap-2 rounded-2xl border border-gray-800 bg-gray-900/80 p-1.5 lg:flex">
            {(['saas', 'terminal'] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                  viewMode === mode ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {mode === 'saas' ? 'SaaS 官网视图' : '专业交易终端视图'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button className="hidden rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm font-semibold text-amber-300 sm:inline-flex">
              免费体验 AI 诊断
            </button>
            <button onClick={() => setMobileNavOpen((value) => !value)} className="rounded-2xl border border-gray-800 bg-gray-900/80 p-2 text-gray-200 lg:hidden">
              {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-gray-800 bg-[#131722] px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-2">
              {(['saas', 'terminal'] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`rounded-xl px-3 py-2 text-left text-sm ${viewMode === mode ? 'bg-amber-500 text-black' : 'bg-gray-900/70 text-gray-300'}`}
                >
                  {mode === 'saas' ? 'SaaS 官网视图' : '专业交易终端视图'}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section id="hero" className="overflow-hidden rounded-[32px] border border-gray-800/70 bg-gradient-to-br from-[#131722] via-[#0f172a] to-[#111827] p-6 shadow-[0_0_80px_rgba(245,158,11,0.08)] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">
                <Sparkles size={14} />
                {viewMode === 'saas' ? '小白也能秒懂的 AI 交易大脑' : '专业交易终端 · 实时动态诊断'}
              </div>
              <h1 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
                让 AI 成为你的顶级交易大脑 — 告别情绪化，精准捕捉黄金与外汇每一个拐点
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                不用懂复杂技术指标。AI 每秒扫描 50+ 机构数据源，直接为你输出精准进场位、止盈位与止损位。
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
                  12,800+ 活跃交易者
                </div>
                <div className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-sm text-amber-300">
                  84.6% 近 30 天胜率
                </div>
                <div className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-2 text-sm text-sky-300">
                  $1.2B+ 追踪模拟资金
                </div>
              </div>

              <div className="mt-6 rounded-[24px] border border-gray-800 bg-[#0f172a]/80 p-4 shadow-inner shadow-black/30">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-200">
                  <Search size={16} className="text-amber-400" />
                  AI 智能实时诊股 / 诊金框
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickTags.map((tag) => (
                    <button key={tag} onClick={() => setDiagnosticQuery(tag)} className="rounded-full border border-gray-800 bg-gray-900/70 px-3 py-1.5 text-xs text-gray-300 transition hover:border-amber-500/40 hover:text-white">
                      {tag}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <input value={diagnosticQuery} onChange={(event) => setDiagnosticQuery(event.target.value)} className="flex-1 rounded-2xl border border-gray-800 bg-gray-950/70 px-4 py-3 text-sm text-white outline-none" placeholder="输入品种或截图" />
                  <button onClick={handleDiagnosis} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-3 text-sm font-bold text-black transition hover:brightness-110">
                    <Brain size={16} />
                    一键 AI 诊断
                  </button>
                </div>
                <div className="mt-4 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100">
                  {isScanning ? (
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="animate-spin" />
                      <span>AI 动态扫描技术面、消息面与主力资金流...</span>
                    </div>
                  ) : diagnosis ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-semibold text-white">{diagnosis.title}</div>
                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                          {diagnosis.direction}
                        </span>
                      </div>
                      <div className="text-sm text-gray-300">{diagnosis.summary}</div>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                        <span>置信度 {diagnosis.winRate}%</span>
                        <span>止损 {diagnosis.stopLoss}</span>
                        <span>止盈 {diagnosis.takeProfit}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-gray-300">点击后，AI 会直接为你给出多空偏向与进场区间。</div>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-gray-800 bg-[#101421]/80 p-4 shadow-2xl shadow-black/30">
              <div className="flex items-center justify-between rounded-2xl border border-gray-800 bg-[#131722] px-4 py-3">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.24em] text-amber-400">实时信号流</div>
                  <div className="mt-1 text-sm font-semibold text-white">{liveSignals[liveIndex]}</div>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  LIVE
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-gray-800 bg-[#131722] p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-white">AI K 线与图形识别</div>
                  <div className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                    自动叠加层
                  </div>
                </div>
                <div className="mt-3 rounded-2xl border border-gray-800 bg-gray-950/60 p-3">
                  <TradingChart />
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-gray-400">
                  <span className="rounded-full border border-gray-800 bg-gray-900/60 px-2.5 py-1">动态趋势支撑线</span>
                  <span className="rounded-full border border-gray-800 bg-gray-900/60 px-2.5 py-1">主力筹码建仓区</span>
                  <span className="rounded-full border border-gray-800 bg-gray-900/60 px-2.5 py-1">最佳买卖信号点</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="analysis" className="grid gap-4 lg:grid-cols-3">
          {[
            { title: 'AI 智能看图', text: '上传 K 线截图，AI 自动标记支撑、阻力与进场点。', icon: Camera, accent: 'text-amber-400' },
            { title: '新闻情绪分析', text: '利多利空标签实时叠加，让消息面一目了然。', icon: Newspaper, accent: 'text-emerald-400' },
            { title: '毫秒级信号流', text: '过去 24 小时内 AI 推送的成功战报实时展示。', icon: Activity, accent: 'text-rose-400' },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-[24px] border border-gray-800 bg-[#131722] p-5">
                <div className={`rounded-2xl bg-gray-900/70 p-3 ${card.accent}`}>
                  <Icon size={18} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-7 text-gray-400">{card.text}</p>
              </div>
            );
          })}
        </section>

        <section className="grid gap-6 rounded-[28px] border border-gray-800 bg-[#131722] p-6 lg:grid-cols-[1fr_0.95fr] lg:p-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">
              <Filter size={14} />
              实时情绪与新闻分析
            </div>
            <h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">从利多利空到综合情绪，一眼看清</h2>
            <div className="mt-4 flex gap-2">
              {[
                { id: 'all', label: '全部' },
                { id: 'bull', label: '利多黄金 🟢' },
                { id: 'bear', label: '利空黄金 🔴' },
              ].map((filter) => (
                <button key={filter.id} onClick={() => setSelectedNewsFilter(filter.id)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${selectedNewsFilter === filter.id ? 'bg-amber-500 text-black' : 'bg-gray-900/70 text-gray-300'}`}>
                  {filter.label}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-3">
              {newsItems.filter((item) => selectedNewsFilter === 'all' || item.type === selectedNewsFilter).map((item) => (
                <div key={item.title} className="rounded-2xl border border-gray-800 bg-[#0f172a]/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${item.type === 'bull' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>{item.impact}</span>
                      <span className="text-xs text-gray-500">{item.time}</span>
                    </div>
                    <ChevronRight size={16} className="text-gray-600" />
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">{item.title}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-emerald-500/10 p-5">
            <div className="rounded-2xl border border-gray-800 bg-[#131722]/90 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <BarChart2 size={16} className="text-amber-400" />
                AI 24 小时战报流
              </div>
              <div className="mt-4 space-y-3">
                {[
                  '09:10 现货黄金 2400 做多，止盈触发，胜率 88%',
                  '12:45 AAPL 反弹信号，建议持有至 210',
                  '17:30 BTC 震荡收敛，AI 推荐观望',
                ].map((signal) => (
                  <div key={signal} className="rounded-2xl border border-gray-800 bg-gray-900/60 p-3 text-sm text-gray-300">
                    {signal}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="calculator" className="grid gap-6 rounded-[28px] border border-gray-800 bg-[#131722] p-6 lg:grid-cols-[0.95fr_1.05fr] lg:p-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-300">
              <ShieldCheck size={14} />
              ROI / 风险推演计算器
            </div>
            <h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">根据本金与风险偏好，实时看清收益与回撤</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              拖动滑块后，AI 会实时输出“预计月度潜在收益区间”、“回撤降低百分比”和“推荐策略模式”。
            </p>
            <div className="mt-6 rounded-[24px] border border-gray-800 bg-[#0f172a]/80 p-4">
              <label className="text-sm font-semibold text-gray-200">本金规模：${principal.toLocaleString()}</label>
              <input type="range" min="1000" max="100000" step="1000" value={principal} onChange={(event) => setPrincipal(Number(event.target.value))} className="mt-3 w-full accent-amber-500" />
              <label className="mt-4 block text-sm font-semibold text-gray-200">风险偏好：{selectedMode.label}</label>
              <input type="range" min="0" max="100" step="1" value={riskBias} onChange={(event) => setRiskBias(Number(event.target.value))} className="mt-3 w-full accent-emerald-500" />
            </div>
          </div>
          <div className="rounded-[24px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-emerald-500/10 p-5">
            <div className="flex items-center justify-between rounded-2xl border border-gray-800 bg-[#131722]/80 p-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-amber-400">预计月度收益</div>
                <div className="mt-2 text-3xl font-black text-white">${monthlyMin.toLocaleString()} - ${monthlyMax.toLocaleString()}</div>
              </div>
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-300">
                <Coins size={20} />
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-800 bg-[#131722]/70 p-4">
                <div className="text-xs uppercase tracking-[0.24em] text-gray-400">策略模式</div>
                <div className="mt-2 text-lg font-semibold text-white">{selectedMode.modeText}</div>
              </div>
              <div className="rounded-2xl border border-gray-800 bg-[#131722]/70 p-4">
                <div className="text-xs uppercase tracking-[0.24em] text-gray-400">回撤降低</div>
                <div className="mt-2 text-lg font-semibold text-emerald-300">{selectedMode.riskReduction}%</div>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-gray-800 bg-[#131722]/70 p-4 text-sm leading-7 text-gray-300">
              AI 会根据你当前的资金规模和交易节奏，自动优化回撤控制与止盈止损执行，提升长期稳定性。
            </div>
          </div>
        </section>

        <section id="reviews" className="grid gap-4 lg:grid-cols-3">
          {[
            { name: '兼职小白', role: '兼职交易新手', text: '以前总是凭感觉亏钱，用 AI 后第一次知道什么叫严格止损。', gain: '+$1,280' },
            { name: '全职宝妈', role: '家庭主妇/交易者', text: '每天只看 5 分钟，就能知道今天该不该跟进。', gain: '+$840' },
            { name: '3年老股民', role: '资深交易者', text: '它把复杂消息面和技术面压缩成一句最清晰的判断。', gain: '+$2,100' },
          ].map((review) => (
            <div key={review.name} className="rounded-[24px] border border-gray-800 bg-[#131722] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-yellow-300 text-sm font-black text-black">
                  {review.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{review.name}</div>
                  <div className="text-xs text-gray-400">{review.role}</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-gray-400">“{review.text}”</p>
              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <TrendingUp size={16} />
                {review.gain} 收益
              </div>
            </div>
          ))}
        </section>

        <section id="pricing" className="rounded-[28px] border border-gray-800 bg-[#131722] p-6 lg:p-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">
                <Zap size={14} />
                订阅方案
              </div>
              <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">从入门到机构，按需升级</h2>
            </div>
            <div className="text-sm text-gray-400">AI 信号仅供参考，不构成投资建议。</div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {[
              { name: '入门体验版', price: '$29', desc: '适合初次体验 AI 交易信号', perks: ['每日 3 条核心信号', '基础 K 线识别', '基础风控提示'] },
              { name: '专业标准版', price: '$99', desc: '最受欢迎，适合持续跟踪市场', perks: ['无限 AI 诊断', '实时新闻情绪分析', '高级止盈止损建议'], featured: true },
              { name: '机构 Copilot 版', price: '定制', desc: '适合团队与资产管理者', perks: ['多账户协作', '私有化策略组合', '高级数据接口'] },
            ].map((plan) => (
              <div key={plan.name} className={`rounded-[24px] border p-5 ${plan.featured ? 'border-amber-500/40 bg-gradient-to-br from-amber-500/10 to-gray-900' : 'border-gray-800 bg-[#0f172a]/70'}`}>
                {plan.featured && <div className="mb-3 inline-flex rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-300">最受欢迎</div>}
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{plan.desc}</p>
                <div className="mt-4 text-3xl font-black text-white">{plan.price}</div>
                <div className="mt-4 space-y-2">
                  {plan.perks.map((perk) => (
                    <div key={perk} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 size={16} className="text-emerald-400" />
                      {perk}
                    </div>
                  ))}
                </div>
                <button className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-2 text-sm font-semibold text-black">
                  立即开始
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 bg-[#0B0E14]/90 px-4 py-6 text-center text-xs text-gray-500 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 GoldMind AI. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <span>AI 信号仅供参考</span>
            <span>•</span>
            <span>不构成投资建议</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
