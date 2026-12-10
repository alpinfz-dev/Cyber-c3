"use client";

import { useState, type FormEvent } from "react";

type Repository = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  forks_count: number;
};

export default function Home() {
  const [tab, setTab] = useState("Dashboard");
  const [query, setQuery] = useState("");
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchGitHub(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setRepos([]);

    try {
      const response = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=12`
      );

      if (!response.ok) {
        throw new Error(
          response.status === 403
            ? "Batas permintaan GitHub tercapai. Coba beberapa saat lagi."
            : "Gagal mengambil data dari GitHub."
        );
      }

      const data = await response.json();
      setRepos(data.items || []);

      if (!data.items?.length) {
        setError("Repository tidak ditemukan.");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }

  const navigation = [
    { name: "Dashboard", icon: "◈" },
    { name: "GitHub Explorer", icon: "⌘" },
    { name: "Code Analyzer", icon: "⌬" },
    { name: "About", icon: "ⓘ" },
  ];

  return (
    <div className="min-h-screen bg-[#050914] text-slate-200">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-cyan-900/40 bg-[#080f20]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/50 bg-cyan-400/10 text-2xl text-cyan-300 shadow-lg shadow-cyan-500/10">
              ⌬
            </div>
            <div>
              <h1 className="text-lg font-black tracking-[0.2em] text-white">
                CYBER<span className="text-cyan-400">-C3</span>
              </h1>
              <p className="text-[9px] tracking-[0.25em] text-cyan-500">
                CYBER INTELLIGENCE CENTER
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            SYSTEM ONLINE
          </div>

          <div className="text-xs text-slate-400">v1.0.0</div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">

        {/* SIDEBAR */}
        <aside className="hidden min-h-screen w-64 shrink-0 border-r border-slate-800/70 p-5 md:block">
          <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-slate-500">
            MAIN MENU
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => setTab(item.name)}
                className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm transition ${
                  tab === item.name
                    ? "border border-cyan-500/20 bg-cyan-500/10 text-cyan-300"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>

          <div className="mt-12 rounded-2xl border border-cyan-900/40 bg-gradient-to-br from-cyan-950/40 to-blue-950/20 p-4">
            <p className="text-xs font-bold text-cyan-300">
              CYBER-C3 CORE
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              Platform eksplorasi GitHub dan pembelajaran keamanan siber.
            </p>
          </div>
        </aside>

        {/* MAIN */}
        <main className="min-w-0 flex-1 px-5 py-8 pb-28 md:px-9">

          {/* MOBILE NAV */}
          <div className="mb-8 flex gap-2 overflow-x-auto md:hidden">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => setTab(item.name)}
                className={`shrink-0 rounded-xl border px-4 py-2 text-xs ${
                  tab === item.name
                    ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                    : "border-slate-800 text-slate-400"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* DASHBOARD */}
          {tab === "Dashboard" && (
            <>
              <div className="mb-10">
                <p className="mb-3 text-xs tracking-[0.3em] text-cyan-400">
                  WELCOME TO CYBER-C3
                </p>

                <h2 className="text-3xl font-black text-white sm:text-5xl">
                  CYBER INTELLIGENCE
                  <span className="block text-cyan-400">
                    COMMAND CENTER.
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                  Jelajahi repository GitHub, pelajari struktur kode,
                  dan tingkatkan pemahaman keamanan digital.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                <button
                  onClick={() => setTab("GitHub Explorer")}
                  className="group rounded-2xl border border-cyan-900/50 bg-[#0b1629] p-6 text-left transition hover:border-cyan-400/70 hover:bg-cyan-950/20"
                >
                  <div className="mb-6 text-4xl text-cyan-400">⌘</div>
                  <h3 className="font-bold text-white">
                    GitHub Explorer
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Cari repository dan source code publik dari GitHub.
                  </p>
                  <p className="mt-5 text-xs text-cyan-400">
                    EXPLORE NOW →
                  </p>
                </button>

                <button
                  onClick={() => setTab("Code Analyzer")}
                  className="group rounded-2xl border border-blue-900/50 bg-[#0b1629] p-6 text-left transition hover:border-blue-400/70"
                >
                  <div className="mb-6 text-4xl text-blue-400">⌬</div>
                  <h3 className="font-bold text-white">
                    Code Analyzer
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Pelajari fungsi, struktur, dan konsep source code.
                  </p>
                  <p className="mt-5 text-xs text-blue-400">
                    LEARN MORE →
                  </p>
                </button>

                <div className="rounded-2xl border border-purple-900/50 bg-[#0b1629] p-6">
                  <div className="mb-6 text-4xl text-purple-400">◈</div>
                  <h3 className="font-bold text-white">
                    Cyber Education
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Pelajari keamanan jaringan dan praktik pertahanan
                    digital secara aman.
                  </p>
                  <p className="mt-5 text-xs text-purple-400">
                    COMING SOON
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0b1220] p-6">
                <h3 className="font-bold text-white">
                  SYSTEM INFORMATION
                </h3>
                <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-slate-500">Platform</p>
                    <p className="mt-2 text-sm text-cyan-300">CYBER-C3</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">GitHub API</p>
                    <p className="mt-2 text-sm text-emerald-400">READY</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Environment</p>
                    <p className="mt-2 text-sm text-blue-300">WEB APP</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* GITHUB EXPLORER */}
          {tab === "GitHub Explorer" && (
            <>
              <div className="mb-8">
                <p className="text-xs tracking-[0.3em] text-cyan-400">
                  REPOSITORY SEARCH
                </p>
                <h2 className="mt-3 text-3xl font-black text-white">
                  GitHub <span className="text-cyan-400">Explorer.</span>
                </h2>
                <p className="mt-3 text-sm text-slate-400">
                  Cari source code dan repository publik GitHub secara langsung.
                </p>
              </div>

              <form onSubmit={searchGitHub} className="flex gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari repository, contoh: nextjs..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#0b1629] px-4 py-4 text-sm text-white outline-none focus:border-cyan-400"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-cyan-500 px-5 text-sm font-bold text-black transition hover:bg-cyan-300 disabled:opacity-50"
                >
                  {loading ? "..." : "SEARCH"}
                </button>
              </form>

              {error && (
                <p className="mt-5 rounded-xl border border-red-900 bg-red-950/30 p-4 text-sm text-red-300">
                  {error}
                </p>
              )}

              <div className="mt-8 space-y-4">
                {repos.map((repo) => (
                  <div
                    key={repo.id}
                    className="rounded-2xl border border-slate-800 bg-[#0b1629] p-5 transition hover:border-cyan-500/50"
                  >
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all font-bold text-cyan-300 hover:text-white"
                    >
                      {repo.full_name} ↗
                    </a>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {repo.description || "Tidak ada deskripsi."}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-5 text-xs text-slate-400">
                      <span>★ {repo.stargazers_count}</span>
                      <span>⑂ {repo.forks_count} Forks</span>
                      <span>{repo.language || "Unknown"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* CODE ANALYZER */}
          {tab === "Code Analyzer" && (
            <>
              <p className="text-xs tracking-[0.3em] text-cyan-400">
                CODE INTELLIGENCE
              </p>
              <h2 className="mt-3 text-3xl font-black text-white">
                Code <span className="text-cyan-400">Analyzer.</span>
              </h2>

              <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0b1629] p-6">
                <div className="text-4xl text-cyan-400">⌬</div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  Understand Every Line.
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Fitur analisis kode akan membantu menjelaskan fungsi,
                  variabel, struktur program, serta potensi masalah
                  keamanan secara edukatif.
                </p>
                <div className="mt-6 rounded-xl border border-yellow-800/40 bg-yellow-950/20 p-4 text-xs leading-6 text-yellow-300">
                  Status: Modul AI belum terhubung. Analisis otomatis
                  memerlukan integrasi backend AI.
                </div>
              </div>
            </>
          )}

          {/* ABOUT */}
          {tab === "About" && (
            <>
              <h2 className="text-3xl font-black text-white">
                About <span className="text-cyan-400">CYBER-C3.</span>
              </h2>
              <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0b1629] p-6">
                <p className="text-sm leading-8 text-slate-400">
                  CYBER-C3 adalah platform eksplorasi repository,
                  pembelajaran pemrograman, dan edukasi keamanan siber.
                  Dibangun untuk membantu pengguna memahami teknologi
                  secara bertanggung jawab.
                </p>
                <p className="mt-5 text-xs text-cyan-400">
                  VERSION 1.0.0
                </p>
              </div>
            </>
          )}

          <footer className="mt-16 border-t border-slate-800 pt-6 text-center text-[10px] tracking-widest text-slate-600">
            CYBER-C3 © 2026 — CYBER INTELLIGENCE CENTER
          </footer>
        </main>
      </div>
    </div>
  );
}
