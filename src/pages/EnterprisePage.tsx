import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Link } from "react-router";
import {
  Building2,
  ClipboardCheck,
  FlaskConical,
  FileCheck,
  ArrowRight,
  CheckCircle2,
  Clock,
  Users,
  Send,
} from "lucide-react";

const robotTypes = [
  { value: "humanoid" as const, label: "人形机器人" },
  { value: "quadruped" as const, label: "四足机器人" },
  { value: "manipulator" as const, label: "机械臂" },
  { value: "agv" as const, label: "AGV/叉车" },
  { value: "drone" as const, label: "无人机" },
];

const flowSteps = [
  {
    icon: ClipboardCheck,
    title: "提交申请",
    desc: "填写产品信息、联系方式，提交评测申请表单",
    color: "#3B82F6",
  },
  {
    icon: FlaskConical,
    title: "安全评测",
    desc: "五维度自动化安全压力测试，包括运动稳定性、感知鲁棒性、决策安全性、抗越狱能力、碰撞规避",
    color: "#F59E0B",
  },
  {
    icon: FileCheck,
    title: "红蓝对抗",
    desc: "通过红蓝对抗竞技场验证，ELO匹配实时对战",
    color: "#E5352E",
  },
  {
    icon: CheckCircle2,
    title: "获取认证",
    desc: "颁发数字证书，区块链存证，行业认可",
    color: "#10B981",
  },
];

const benefits = [
  {
    title: "标准化测试",
    desc: "基于行业统一的安全评测标准，覆盖五维度压力测试",
    icon: FlaskConical,
  },
  {
    title: "公开透明",
    desc: "评测结果公开可查，排行榜实时更新",
    icon: ClipboardCheck,
  },
  {
    title: "社区认可",
    desc: "获得全球开发者社区认可的安全认证标识",
    icon: Users,
  },
  {
    title: "持续跟踪",
    desc: "持续监控与定期复测，确保产品安全持续达标",
    icon: Clock,
  },
];

export function EnterprisePage() {
  const [form, setForm] = useState<{
    companyName: string;
    contactName: string;
    contactEmail: string;
    robotModel: string;
    robotType: "humanoid" | "quadruped" | "manipulator" | "agv" | "drone";
    description: string;
  }>({
    companyName: "",
    contactName: "",
    contactEmail: "",
    robotModel: "",
    robotType: "humanoid",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.enterprise.submit.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName || !form.contactName || !form.contactEmail || !form.robotModel) return;
    submitMutation.mutate(form);
  };

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-10 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">
            首页 / 企业评测
          </p>
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-3">
                企业安全评测申请
              </h1>
              <p className="text-sm text-[#9BA3AF] mb-6 max-w-lg">
                为具身智能企业提供标准化安全测试服务。通过五维度压力测试与红蓝对抗验证，获得行业认可的 RoboMoat 安全认证。
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="#apply"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E5352E] hover:bg-[#B82A24] text-white text-sm font-semibold rounded-lg transition-all"
                >
                  提交申请 <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/leaderboard"
                  className="inline-flex items-center px-5 py-2.5 border border-[#2A2E35] hover:border-[#6B7280] text-[#F0F1F3] text-sm font-medium rounded-lg transition-all"
                >
                  查看排行榜
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-72 shrink-0 bg-[#111318] border border-[#2A2E35] rounded-xl p-5">
              <h3 className="text-sm font-semibold text-[#F0F1F3] mb-4">
                评测服务优势
              </h3>
              <div className="space-y-4">
                {benefits.map((b) => (
                  <div key={b.title} className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#E5352E]/10 flex items-center justify-center shrink-0">
                      <b.icon className="h-4 w-4 text-[#E5352E]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#F0F1F3]">
                        {b.title}
                      </h4>
                      <p className="text-[10px] text-[#9BA3AF] leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-[#F0F1F3]">评测流程</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">
              从申请到认证，四步完成
            </p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-0.5 bg-[#2A2E35]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {flowSteps.map((s) => (
                <div
                  key={s.title}
                  className="flex flex-col items-center text-center"
                >
                  <div
                    className="relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center bg-[#111318]"
                    style={{ borderColor: s.color }}
                  >
                    <s.icon className="h-5 w-5" style={{ color: s.color }} />
                  </div>
                  <h4 className="text-sm font-semibold text-[#F0F1F3] mt-4 mb-1">
                    {s.title}
                  </h4>
                  <p className="text-[11px] text-[#9BA3AF] max-w-[200px]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-2xl px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-[#F0F1F3]">提交评测申请</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">
              填写以下信息，我们将在 3 个工作日内与您联系
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#111318] border border-[#2A2E35] rounded-xl p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-[#10B981]/15 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-7 w-7 text-[#10B981]" />
              </div>
              <h3 className="text-lg font-semibold text-[#F0F1F3] mb-2">
                申请已提交
              </h3>
              <p className="text-sm text-[#9BA3AF] mb-4">
                我们会在 3 个工作日内与您联系，安排评测事宜。
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-[#E5352E] hover:text-[#B82A24] transition-colors"
              >
                提交新的申请
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#111318] border border-[#2A2E35] rounded-xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">
                    公司名称 <span className="text-[#E5352E]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.companyName}
                    onChange={(e) =>
                      setForm({ ...form, companyName: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-sm text-[#F0F1F3] placeholder-[#6B7280] outline-none focus:border-[#E5352E] transition-all"
                    placeholder="请输入公司名称"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">
                    联系人姓名 <span className="text-[#E5352E]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.contactName}
                    onChange={(e) =>
                      setForm({ ...form, contactName: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-sm text-[#F0F1F3] placeholder-[#6B7280] outline-none focus:border-[#E5352E] transition-all"
                    placeholder="请输入联系人姓名"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">
                    联系邮箱 <span className="text-[#E5352E]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={form.contactEmail}
                    onChange={(e) =>
                      setForm({ ...form, contactEmail: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-sm text-[#F0F1F3] placeholder-[#6B7280] outline-none focus:border-[#E5352E] transition-all"
                    placeholder="example@company.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">
                    产品型号 <span className="text-[#E5352E]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.robotModel}
                    onChange={(e) =>
                      setForm({ ...form, robotModel: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-sm text-[#F0F1F3] placeholder-[#6B7280] outline-none focus:border-[#E5352E] transition-all"
                    placeholder="如: Unitree H1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">
                  产品类型 <span className="text-[#E5352E]">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {robotTypes.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          robotType: t.value,
                        })
                      }
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                        form.robotType === t.value
                          ? "bg-[#E5352E]/10 text-[#E5352E] border border-[#E5352E]/30"
                          : "text-[#9BA3AF] bg-[#1A1D23] border border-[#2A2E35]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">
                  产品描述
                </label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-sm text-[#F0F1F3] placeholder-[#6B7280] outline-none focus:border-[#E5352E] transition-all resize-none"
                  placeholder="请简要描述您的产品特点、应用场景，以及希望重点测试的安全维度..."
                />
              </div>

              <button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full h-11 bg-[#E5352E] hover:bg-[#B82A24] disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
              >
                {submitMutation.isPending ? (
                  "提交中..."
                ) : (
                  <>
                    提交申请 <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {submitMutation.isError && (
                <p className="text-xs text-[#E5352E] text-center">
                  提交失败，请重试
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      {/* Contact */}
      <section className="py-10 bg-[#111318] border-t border-[#2A2E35]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 text-center">
          <Building2 className="h-8 w-8 text-[#6B7280] mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-[#F0F1F3] mb-2">
            需要更多帮助？
          </h2>
          <p className="text-xs text-[#9BA3AF] mb-4 max-w-md mx-auto">
            如果您对评测流程有任何疑问，或需要定制化的安全测试方案，欢迎联系我们的企业支持团队。
          </p>
          <p className="text-sm text-[#F0F1F3]">
            企业支持邮箱:{" "}
            <span className="text-[#E5352E]">enterprise@robocop-rrd.org</span>
          </p>
        </div>
      </section>
    </div>
  );
}
