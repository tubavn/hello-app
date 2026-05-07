"use client";

import { useState } from "react";

const stats = [
  { title: "Bài đăng", value: 120, icon: "📝" },
  { title: "Tương tác", value: "8,542", icon: "💬" },
  { title: "Chiến dịch", value: 16, icon: "🎯" },
  { title: "Đã hoàn thành", value: 87, icon: "✅" }
];

const contentList = [
  {
    title: "Ra mắt sản phẩm X",
    status: "Đã đăng",
    date: "1/6/2024"
  },
  {
    title: "Chiến dịch Hè 2024",
    status: "Chờ duyệt",
    date: "28/5/2024"
  },
  {
    title: "Livestream giao lưu KOLs",
    status: "Đang thực hiện",
    date: "23/5/2024"
  },
  {
    title: "Cập nhật Blog tháng 6",
    status: "Đã đăng",
    date: "4/6/2024"
  }
];

const tasks = [
  { task: "Thiết kế banner mới", owner: "Trung", due: "6/6/2024", status: "Đang làm" },
  { task: "Lên lịch Facebook post", owner: "Lan", due: "5/6/2024", status: "Chưa làm" },
  { task: "Chuẩn bị nội dung video", owner: "Minh", due: "7/6/2024", status: "Chưa làm" },
  { task: "Theo dõi hiệu quả Instagram", owner: "Hải", due: "5/6/2024", status: "Đã xong" }
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-neutral-900 text-neutral-100 font-sans">
      {/* Sidebar */}
      <aside className={classNames(
        "fixed top-0 left-0 h-full flex flex-col bg-neutral-950 shadow-lg z-40 transition-transform",
        "w-64 p-6 border-r border-neutral-800",
        "!hidden md:!flex"
      )}>
        <div className="flex items-center gap-3 mb-8">
          <span className="text-2xl font-extrabold tracking-tight text-white">📣</span>
          <span className="text-xl font-bold text-white">Truyền Thông</span>
        </div>
        <nav className="flex flex-col gap-3 mt-2">
          <a className="px-3 py-2 rounded bg-neutral-800/60 font-semibold text-white" href="#">
            Dashboard
          </a>
          <a className="px-3 py-2 rounded hover:bg-neutral-800 transition" href="#">
            Danh sách bài đăng
          </a>
          <a className="px-3 py-2 rounded hover:bg-neutral-800 transition" href="#">
            Công việc
          </a>
          <a className="px-3 py-2 rounded hover:bg-neutral-800 transition" href="#">
            Cài đặt
          </a>
        </nav>
        <div className="mt-auto text-xs text-neutral-500 pt-8">
          © {new Date().getFullYear()} SaaS truyền thông
        </div>
      </aside>

      {/* Mobile sidebar toggle */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-neutral-800 text-white w-10 h-10 rounded flex items-center justify-center shadow-lg"
        onClick={() => setSidebarOpen((v) => !v)}
        aria-label="Mở menu"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      {/* Mobile sidebar */}
      <aside
        className={classNames(
          "fixed top-0 left-0 h-full w-60 p-6 bg-neutral-950 shadow-lg z-40 transition-transform border-r border-neutral-800",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "md:!hidden"
        )}
      >
        <div className="flex items-center gap-3 mb-8">
          <span className="text-2xl font-extrabold tracking-tight text-white">📣</span>
          <span className="text-xl font-bold text-white">Truyền Thông</span>
        </div>
        <nav className="flex flex-col gap-3 mt-2">
          <a className="px-3 py-2 rounded bg-neutral-800/60 font-semibold text-white" href="#">
            Dashboard
          </a>
          <a className="px-3 py-2 rounded hover:bg-neutral-800 transition" href="#">
            Danh sách bài đăng
          </a>
          <a className="px-3 py-2 rounded hover:bg-neutral-800 transition" href="#">
            Công việc
          </a>
          <a className="px-3 py-2 rounded hover:bg-neutral-800 transition" href="#">
            Cài đặt
          </a>
        </nav>
        <div className="mt-auto text-xs text-neutral-500 pt-8">
          © {new Date().getFullYear()} SaaS truyền thông
        </div>
        <button
          className="absolute top-4 right-4 text-neutral-400"
          aria-label="Đóng menu"
          onClick={() => setSidebarOpen(false)}
        >
          <svg width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M6 6l10 10M6 16L16 6" />
          </svg>
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-center px-6 pt-8 pb-4 bg-neutral-900/90 backdrop-blur border-b border-neutral-800">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Dashboard quản lý truyền thông</h1>
            <p className="text-neutral-400 text-sm">
              Giám sát nội dung, công việc và hiệu quả chiến dịch truyền thông của bạn từ một nơi duy nhất 👋
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <button className="px-4 py-2 bg-purple-700 hover:bg-purple-800 transition text-white font-semibold rounded shadow">
              + Tạo mới
            </button>
            <button className="p-2 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300">
              <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx={12} cy={12} r={10} />
                <path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
              </svg>
            </button>
          </div>
        </header>

        {/* Stat cards */}
        <section className="px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <div key={stat.title} className="bg-gradient-to-tr from-purple-900/90 to-neutral-900 rounded-xl shadow border border-neutral-800 px-6 py-6 flex flex-col gap-3 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-3">
                <span className="text-xl">{stat.icon}</span>
                <div className="font-semibold text-neutral-300">{stat.title}</div>
              </div>
              <div className="text-3xl font-extrabold text-white">{stat.value}</div>
            </div>
          ))}
        </section>

        {/* Dashboard body */}
        <section className="flex flex-col gap-8 md:flex-row px-6 pb-8 min-h-0 flex-1">
          {/* Content List */}
          <div className="flex-1 md:mr-6 max-w-xl">
            <div className="bg-neutral-900 rounded-xl border border-neutral-800 shadow p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white">Danh sách nội dung</h2>
                <a href="#" className="text-purple-400 text-sm hover:underline">Xem tất cả</a>
              </div>
              <ul className="divide-y divide-neutral-800">
                {contentList.map(({ title, status, date }, idx) => (
                  <li key={idx} className="py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <div className="font-semibold text-neutral-200">{title}</div>
                      <div className="text-xs text-neutral-400">{date}</div>
                    </div>
                    <span className={classNames(
                      "rounded px-3 py-1 text-xs font-medium ml-auto",
                      status === "Đã đăng" ? "bg-green-800 text-green-200" :
                        status === "Chờ duyệt" ? "bg-yellow-800 text-yellow-100" :
                        status === "Đang thực hiện" ? "bg-blue-800 text-blue-100" :
                        "bg-neutral-800 text-neutral-300"
                    )}>{status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Task Table */}
          <div className="flex-1 max-w-2xl">
            <div className="bg-neutral-900 rounded-xl border border-neutral-800 shadow p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white">Bảng công việc</h2>
                <a href="#" className="text-purple-400 text-sm hover:underline">Quản lý</a>
              </div>
              <div className="relative overflow-x-auto rounded-lg">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-neutral-950/70">
                      <th className="px-3 py-2 text-left font-semibold text-neutral-400">Công việc</th>
                      <th className="px-3 py-2 text-left font-semibold text-neutral-400">Phụ trách</th>
                      <th className="px-3 py-2 text-left font-semibold text-neutral-400">Hạn</th>
                      <th className="px-3 py-2 text-center font-semibold text-neutral-400">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((t, i) => (
                      <tr key={i} className="border-b border-neutral-800 hover:bg-neutral-800/40">
                        <td className="px-3 py-2 text-neutral-100">{t.task}</td>
                        <td className="px-3 py-2">{t.owner}</td>
                        <td className="px-3 py-2">{t.due}</td>
                        <td className="px-3 py-2 text-center">
                          <span className={classNames(
                            "rounded px-2 py-1 text-xs font-medium",
                            t.status === "Đã xong"
                              ? "bg-green-800 text-green-200"
                              : t.status === "Đang làm"
                                ? "bg-blue-800 text-blue-100"
                                : "bg-yellow-800 text-yellow-100"
                          )}>{t.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}