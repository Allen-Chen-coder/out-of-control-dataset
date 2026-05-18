import { useState } from "react";
import { trpc } from "@/providers/trpc";
import {
  Bug,
  Zap,
  Shield,
  Clock,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Copy,
  CheckCircle2,
  Loader2,
  Terminal,
} from "lucide-react";

export function ApiDocsPage() {
  const { data: docs, isLoading } = trpc.apiDoc.list.useQuery();
  const [expanded, setExpanded] = useState<number | null>(null);
  const [copied, setCopied] = useState<number | null>(null);

  const copy = (text: string, i: number) => {
    navigator.clipboard.writeText(text);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / API 文档</p>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full mb-3">
              <Bug className="h-3 w-3 text-[#F59E0B]" />
              <span className="text-[10px] font-medium text-[#F59E0B]">v2.1.0 API</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">
              API 文档
            </h1>
            <p className="text-sm text-[#9BA3AF] mb-4 leading-relaxed">
              RoboMoat 核心 API 参考。提供失控检测、临界值查询、物理干预 SLA 等接口。
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-6 bg-[#111318]">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="bg-[#08090A] border border-[#2A2E35] rounded-xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F0F1F3] mb-1">API 设计原则</h3>
                <p className="text-xs text-[#9BA3AF] leading-relaxed">
                  Isaac Sim 和 Gazebo 的 API 是 step() 和 get_reward()——它们用于训练机器人。
                  RoboMoat 的 API 是 get_failure_modes()——我们专注于失控检测与风险评估。
                  返回的不是奖励值，而是失效临界点。这种确定性的避损数据，
                  是企业做出安全决策的关键依据。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Endpoints from Backend */}
      <section className="py-6 bg-[#08090A]">
        <div className="mx-auto max-w-5xl px-4 lg:px-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-12 text-xs text-[#6B7280]">
              <Loader2 className="h-4 w-4 animate-spin mr-2" /> 加载中...
            </div>
          ) : (
            <div className="space-y-3">
              {(docs ?? []).map((doc, i) => (
                <div key={doc.id} className="bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpanded(expanded === doc.id ? null : doc.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#1A1D23] transition-colors"
                  >
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0" style={{ backgroundColor: `${doc.color ?? "#3B82F6"}15`, color: doc.color ?? "#3B82F6" }}>{doc.method}</span>
                    <code className="text-xs font-mono text-[#F0F1F3] flex-1 min-w-0 truncate">{doc.endpoint}</code>
                    {expanded === doc.id ? <ChevronUp className="h-4 w-4 text-[#6B7280] shrink-0" /> : <ChevronDown className="h-4 w-4 text-[#6B7280] shrink-0" />}
                  </button>
                  {expanded === doc.id && (
                    <div className="px-4 pb-4 border-t border-[#2A2E35]">
                      <p className="text-xs text-[#9BA3AF] mt-3 mb-3">{doc.description}</p>
                      {doc.requestBody && (
                        <div className="mb-2">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-medium text-[#6B7280]">Request</span>
                            <button onClick={() => doc.requestBody && copy(doc.requestBody, i * 2)} className="text-[10px] text-[#6B7280] hover:text-[#F0F1F3]">
                              {copied === i * 2 ? <CheckCircle2 className="h-3 w-3 text-[#10B981]" /> : <Copy className="h-3 w-3" />}
                            </button>
                          </div>
                          <pre className="bg-[#08090A] border border-[#2A2E35] rounded-lg p-3 font-mono text-[10px] text-[#9BA3AF] leading-relaxed overflow-x-auto">{doc.requestBody}</pre>
                        </div>
                      )}
                      {doc.responseBody && (
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-medium text-[#6B7280]">Response</span>
                            <button onClick={() => doc.responseBody && copy(doc.responseBody, i * 2 + 1)} className="text-[10px] text-[#6B7280] hover:text-[#F0F1F3]">
                              {copied === i * 2 + 1 ? <CheckCircle2 className="h-3 w-3 text-[#10B981]" /> : <Copy className="h-3 w-3" />}
                            </button>
                          </div>
                          <pre className="bg-[#08090A] border border-[#2A2E35] rounded-lg p-3 font-mono text-[10px] text-[#9BA3AF] leading-relaxed overflow-x-auto">{doc.responseBody}</pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SLA Info */}
      <section className="py-8 bg-[#111318]">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="flex items-start gap-3 bg-[#08090A] border border-[#2A2E35] rounded-xl p-5">
            <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center shrink-0">
              <Shield className="h-5 w-5 text-[#10B981]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#F0F1F3] mb-2">确定性的避损数据</h3>
              <p className="text-xs text-[#9BA3AF] leading-relaxed mb-3">
                企业把模型传上来，我们不是在软件层管它，而是通过模拟器告诉它：
                在你的算法逻辑下，当电机扭矩达到 85.4 Nm 时，你的软件锁会失效，
                而 RoboMoat 的物理干预能在 12 毫秒内止损。
                这种确定性的避损数据，才是打动大厂老板的硬通货。
              </p>
              <div className="flex flex-wrap gap-3 text-[10px]">
                <span className="flex items-center gap-1 text-[#10B981]"><Clock className="h-3 w-3" /> 检测延迟: 3ms</span>
                <span className="flex items-center gap-1 text-[#10B981]"><Zap className="h-3 w-3" /> 决策延迟: 5ms</span>
                <span className="flex items-center gap-1 text-[#10B981]"><Terminal className="h-3 w-3" /> 执行延迟: 4ms</span>
                <span className="flex items-center gap-1 text-[#F59E0B]"><Shield className="h-3 w-3" /> 总 SLA: 12ms (99.9%)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
