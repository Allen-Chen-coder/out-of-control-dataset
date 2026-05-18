import { Link } from "react-router";
import { Hexagon, Github, Twitter, Mail } from "lucide-react";

const footerLinks = {
  platform: [
    { label: "SDK 下载", href: "/sdk" },
    { label: "API 文档", href: "/api-docs" },
    { label: "边缘场景库", href: "/edge-cases" },
    { label: "失控测试", href: "/test" },
    { label: "排行榜", href: "/leaderboard" },
  ],
  resources: [
    { label: "get_failure_modes()", href: "/api-docs" },
    { label: "物理临界值数据规范", href: "/edge-cases" },
    { label: "SDK 隐私说明", href: "/sdk" },
    { label: "开源协议 (MIT)", href: "#" },
    { label: "论文引用", href: "#" },
  ],
  community: [
    { label: "GitHub", href: "#" },
    { label: "讨论区", href: "/community" },
    { label: "红蓝对抗", href: "/arena" },
    { label: "贡献者排行", href: "/community" },
    { label: "企业评测申请", href: "/enterprise" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[#2A2E35] bg-[#111318]">
      <div className="mx-auto max-w-7xl px-4 lg:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Hexagon className="h-5 w-5 text-[#E5352E]" strokeWidth={2.5} />
              <span className="text-sm font-bold text-[#F0F1F3]">RoboMoat <span className="text-[#E5352E]">RRD</span></span>
            </Link>
            <p className="text-xs text-[#6B7280] leading-relaxed mb-4">具身智能风险对冲工具。教机器人怎么输——提供本地化加密SDK与 get_failure_modes() API，采集物理临界值数据。</p>
            <div className="flex gap-3">
              <span className="text-[#6B7280]"><Github className="h-4 w-4" /></span>
              <span className="text-[#6B7280]"><Twitter className="h-4 w-4" /></span>
              <span className="text-[#6B7280]"><Mail className="h-4 w-4" /></span>
            </div>
          </div>
          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="text-sm font-semibold text-[#F0F1F3] mb-4 capitalize">{key === "platform" ? "平台" : key === "resources" ? "资源" : "社区"}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-xs text-[#9BA3AF] hover:text-[#F0F1F3] transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-[#2A2E35] flex flex-col sm:flex-row justify-between gap-4 text-xs text-[#4B5563]">
          <p>&copy; 2026 RoboMoat RRD Platform. All rights reserved.</p>
          <div className="flex gap-4">
            <span>隐私政策</span>
            <span>服务条款</span>
            <span>联系我们</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
