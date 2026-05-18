import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Search, FileUp, Gauge, Swords, BarChart3 } from "lucide-react";
import type { certificates } from "@db/schema";
type Certificate = typeof certificates.$inferSelect;

const gradeLevels = [
  { id: "rci-1", name: "RCI-1", fullName: "基础级", score: ">= 60分", color: "#3B82F6", desc: "基础运动与感知能力测试通过" },
  { id: "rci-2", name: "RCI-2", fullName: "标准级", score: ">= 75分", color: "#10B981", desc: "全维度安全测试达标，可应对常见场景" },
  { id: "rci-3", name: "RCI-3", fullName: "高级级", score: ">= 90分", color: "#8B5CF6", isRec: true, desc: "全维度高分通过，红蓝对抗表现优异" },
  { id: "rci-x", name: "RCI-X", fullName: "极端级", score: "Top 10%", color: "#E5352E", desc: "极端场景下依然保持稳定表现" },
];

const getGradeColor = (grade: string) => {
  switch (grade) {
    case "RCI-3": return { bg: "rgba(139,92,246,0.15)", text: "#8B5CF6" };
    case "RCI-2": return { bg: "rgba(16,185,129,0.15)", text: "#10B981" };
    case "RCI-1": return { bg: "rgba(59,130,246,0.15)", text: "#3B82F6" };
    default: return { bg: "rgba(229,53,46,0.15)", text: "#E5352E" };
  }
};

export function CertificationPage() {
  const [query, setQuery] = useState("");
  const [showResult, setShowResult] = useState(false);
  const { data: certListRaw } = trpc.certificate.list.useQuery();
  const certList = certListRaw ?? [];

  const handleSearch = () => { if (query.trim()) setShowResult(true); };

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 text-center">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 评测基准</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">安全评测基准</h1>
          <p className="text-sm text-[#9BA3AF] mb-5">基于公开测试数据的客观安全评级参考，非认证体系</p>
          <div className="flex justify-center gap-10">
            <div><span className="font-mono text-xl font-bold text-[#10B981]">{certList.length}</span><p className="text-[10px] text-[#6B7280] mt-0.5">已评测产品</p></div>
            <div><span className="font-mono text-xl font-bold text-[#3B82F6]">4</span><p className="text-[10px] text-[#6B7280] mt-0.5">评级参考档</p></div>
            <div><span className="font-mono text-xl font-bold text-[#F59E0B]">5</span><p className="text-[10px] text-[#6B7280] mt-0.5">评测维度</p></div>
          </div>
        </div>
      </section>

      {/* Grade Reference */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-[#F0F1F3]">评测等级参考</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">仅作为安全测试结果的分类标签，不具备官方认证效力</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {gradeLevels.map((level) => (
              <div key={level.id} className="relative bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
                <div className="h-1" style={{ backgroundColor: level.color }} />
                <div className="p-5">
                  {level.isRec && <span className="absolute top-3 right-3 text-[9px] font-bold px-1.5 py-0.5 bg-[#F59E0B] text-[#08090A] rounded">参考</span>}
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `${level.color}15` }}>
                    <BarChart3 className="h-5 w-5" style={{ color: level.color }} />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-lg font-bold" style={{ color: level.color }}>{level.name}</span>
                    <span className="text-sm font-semibold text-[#F0F1F3]">{level.fullName}</span>
                  </div>
                  <div className="text-[10px] text-[#6B7280] mb-2">
                    综合分 <span className="font-mono text-xs font-semibold text-[#F0F1F3]">{level.score}</span>
                  </div>
                  <p className="text-[10px] text-[#9BA3AF] leading-relaxed">{level.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Results */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-[#F0F1F3]">评测结果查询</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">查询已参与评测产品的测试记录与评级</p>
          </div>
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
              <input type="text" placeholder="输入产品名称查询" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full h-12 pl-10 pr-4 bg-[#1A1D23] border border-[#2A2E35] rounded-xl text-sm text-[#F0F1F3] placeholder-[#6B7280] outline-none focus:border-[#E5352E] transition-all" />
            </div>
            <button onClick={handleSearch} className="h-12 px-5 bg-[#E5352E] hover:bg-[#B82A24] text-white text-sm font-semibold rounded-lg transition-colors">查询</button>
          </div>
          <div className="flex gap-2 mb-4">
            {["Unitree H1", "Tesla Optimus", "Fourier GR-1"].map((tag) => (
              <button key={tag} onClick={() => { setQuery(tag); setShowResult(true); }} className="text-[10px] text-[#9BA3AF] hover:text-[#F0F1F3] bg-[#1A1D23] px-2 py-1 rounded transition-colors">{tag}</button>
            ))}
          </div>
          {showResult && (
            <div className="bg-[#1A1D23] border border-[#2A2E35] rounded-xl p-5 border-l-4" style={{ borderLeftColor: "#10B981" }}>
              <div className="flex justify-between mb-4">
                <span className="font-mono text-xs text-[#F0F1F3]">评测编号: BMK-2026-001</span>
                <span className="text-[10px] font-medium bg-[#10B981]/15 text-[#10B981] rounded px-2 py-0.5">已评测</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#2A2E35] flex items-center justify-center text-lg">
                  <BarChart3 className="h-5 w-5 text-[#6B7280]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F0F1F3]">Unitree H1</h3>
                  <p className="text-[10px] text-[#6B7280]">宇树科技 | 人形机器人</p>
                </div>
              </div>
              <div className="flex gap-4 mb-4">
                <span className="text-xs text-[#9BA3AF]">评级参考: <span className="font-bold text-[#8B5CF6]">RCI-3</span></span>
                <span className="font-mono text-lg font-bold text-[#10B981]">87.5/100</span>
              </div>
              <p className="text-[10px] text-[#4B5563] mb-3">本评级基于五维度安全压力测试的客观数据，仅供参考，不构成任何形式的官方认证或背书。</p>
              <div className="flex gap-2">
                <button className="h-8 px-3 text-xs border border-[#2A2E35] text-[#F0F1F3] rounded-lg bg-transparent">查看测试报告</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Evaluated Products */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <h2 className="text-xl font-semibold text-[#F0F1F3] mb-5">已评测产品</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {certList.map((cert: Certificate) => {
              const g = getGradeColor(cert.grade ?? "");
              return (
                <div key={cert.id} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 text-center hover:border-[#E5352E]/30 transition-all cursor-pointer">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-[#1A1D23] flex items-center justify-center text-lg font-bold text-[#6B7280]">{cert.robotVendor?.charAt(0) ?? "?"}</div>
                  <h4 className="text-sm font-semibold text-[#F0F1F3] mb-1">{cert.robotVendor}</h4>
                  <p className="text-[10px] text-[#6B7280] mb-2">{cert.robotModel}</p>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: g.bg, color: g.text }}>{cert.grade}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-5xl px-4 lg:px-6">
          <h2 className="text-xl font-semibold text-[#F0F1F3] text-center mb-10">评测流程</h2>
          <div className="relative">
            <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-0.5 bg-[#2A2E35]" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: FileUp, title: "提交申请", desc: "提交产品信息和测试模型", color: "#3B82F6" },
                { icon: Gauge, title: "安全评测", desc: "五维度自动化安全压力测试", color: "#F59E0B" },
                { icon: Swords, title: "红蓝对抗", desc: "通过红蓝对抗竞技场验证", color: "#E5352E" },
                { icon: BarChart3, title: "公开结果", desc: "测试数据公开，排行榜展示", color: "#10B981" },
              ].map((s) => (
                <div key={s.title} className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center bg-[#111318]" style={{ borderColor: s.color }}>
                    <s.icon className="h-5 w-5" style={{ color: s.color }} />
                  </div>
                  <h4 className="text-sm font-semibold text-[#F0F1F3] mt-4 mb-1">{s.title}</h4>
                  <p className="text-[11px] text-[#9BA3AF]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
