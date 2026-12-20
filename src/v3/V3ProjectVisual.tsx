import type { V3ProjectPreviewKind } from './v3Data'

type V3ProjectVisualProps = {
  kind: V3ProjectPreviewKind
  accent: string
}

export default function V3ProjectVisual({ kind, accent }: V3ProjectVisualProps) {
  if (kind === 'kryincraft') {
    return (
      <div className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between font-mono text-xs bg-[#070b0a]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]" />
            <span className="text-emerald-300 tracking-wider uppercase text-[11px]">Indian Node · Online</span>
          </div>
          <span className="text-slate-400 text-[11px]">20.0 TPS · Paper 26.3</span>
        </div>

        <div className="my-4 space-y-2 text-[11px] leading-relaxed text-slate-300">
          <div className="text-slate-500">[00:14:02] Outbound agent connected (TLS 1.3)</div>
          <div>
            <span className="text-emerald-400">[✓]</span> Heartbeat + command claim synced (7s idle / 0.5s burst)
          </div>
          <div>
            <span className="text-cyan-400">[Geyser]</span> Bedrock UDP 19132 + Java TCP 25565 ready
          </div>
          <div>
            <span className="text-amber-300">[Backup]</span> World snapshot verified · 0 inbound ports open
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-[10px] uppercase tracking-wider">
          <div className="rounded-lg bg-white/[0.04] px-3 py-2 border border-white/5">
            <div className="text-slate-500">Heap</div>
            <div className="text-white font-semibold mt-0.5">2.1 / 4.0 GB</div>
          </div>
          <div className="rounded-lg bg-white/[0.04] px-3 py-2 border border-white/5">
            <div className="text-slate-500">Quota</div>
            <div className="text-emerald-300 font-semibold mt-0.5">-96% Calls</div>
          </div>
          <div className="rounded-lg bg-white/[0.04] px-3 py-2 border border-white/5">
            <div className="text-slate-500">Auth</div>
            <div className="text-cyan-300 font-semibold mt-0.5">Supabase RLS</div>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'pinger') {
    return (
      <div className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between font-mono text-xs bg-[#060b0f]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-cyan-300 text-[11px] uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            200 OK · 142ms
          </span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-300">
            60-Day Guard: Active
          </span>
        </div>

        {/* Crisp SVG heartbeat telemetry wave */}
        <div className="my-3 rounded-xl border border-white/10 bg-[#091219] p-4">
          <svg viewBox="0 0 320 72" className="w-full h-16" fill="none" aria-hidden="true">
            <path
              d="M0 38 H56 L72 38 L84 12 L98 62 L112 24 L124 38 H188 L204 38 L216 14 L230 60 L244 26 L256 38 H320"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>.github/workflows/ping-all.yml</span>
            <span className="text-emerald-300">cron: 0 6 */3 * *</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-3">
          <span>Supabase REST → /auth/v1/health</span>
          <span className="text-white">data/status.json [skip ci]</span>
        </div>
      </div>
    )
  }

  if (kind === 'turboc') {
    return (
      <div className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between font-mono text-xs bg-[#081226]">
        <div className="flex items-center justify-between rounded-t-lg bg-[#1d4ed8] px-3 py-1.5 text-[10px] text-white">
          <span>MAIN.CPP — TURBO C++ 3.2</span>
          <span className="text-emerald-300">WASM · 0.3s INJECT</span>
        </div>
        <div className="flex-1 bg-[#0b1f52] border-x border-b border-blue-400/25 p-4 text-[11px] leading-relaxed text-blue-100 rounded-b-lg">
          <div className="text-cyan-300">#include &lt;iostream.h&gt;</div>
          <div className="text-cyan-300">#include &lt;conio.h&gt;</div>
          <div className="mt-2 text-yellow-200">void main() &#123;</div>
          <div className="pl-4 text-white">clrscr();</div>
          <div className="pl-4 text-emerald-300">cout &lt;&lt; &quot;Zero ads. Pure DOSBox WASM.&quot;;</div>
          <div className="pl-4 text-white">getch();</div>
          <div className="text-yellow-200">&#125;</div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-blue-200/75">
          <span>Alt+F9 Compile · Ctrl+F9 Run</span>
          <span className="text-emerald-300">turbocplus.vercel.app</span>
        </div>
      </div>
    )
  }

  if (kind === 'attendance') {
    return (
      <div className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between font-mono text-xs bg-[#080a16]">
        <div className="flex items-center justify-between">
          <span className="text-indigo-300 uppercase tracking-wider text-[11px]">SmartCampus · Dynamic QR</span>
          <span className="text-emerald-300 text-[11px]">94.8% Present</span>
        </div>

        <div className="my-4 grid grid-cols-5 gap-2 items-end h-24 px-2">
          {[74, 88, 92, 95, 91].map((pct, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                className="w-full rounded-t-md"
                style={{
                  height: `${pct}%`,
                  background: i === 3 ? '#10b981' : 'linear-gradient(180deg, #6366f1, rgba(99,102,241,0.35))',
                }}
              />
              <span className="text-[10px] text-slate-500">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400 border-t border-white/10 pt-3">
          <span>JWT + RBAC (Admin / Teacher / Kiosk)</span>
          <span className="text-indigo-300">FastAPI + Postgres</span>
        </div>
      </div>
    )
  }

  if (kind === 'balanceguild') {
    return (
      <div className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between font-mono text-xs bg-[#110e09]">
        <div className="flex items-center justify-between">
          <span className="text-amber-300 font-semibold tracking-wider uppercase text-[11px]">balancedguild.com</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-300 text-[10px] uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Java Online
          </span>
        </div>

        <div className="my-4 grid grid-cols-2 gap-2.5 text-[11px]">
          {['Duels Arena', 'Crystal PvP', 'Manhunt', 'FFA Practice'].map((mode) => (
            <div key={mode} className="rounded-xl border border-amber-400/20 bg-amber-500/[0.07] px-3.5 py-3 text-amber-100">
              <div className="font-semibold">{mode}</div>
              <div className="text-[10px] text-amber-300/70 mt-0.5">Live Queue Ready</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400 border-t border-white/10 pt-3">
          <span>Forum · Voting · 8-Tier Staff Panel</span>
          <span className="text-amber-300">Node 24 + SQLite</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between font-mono text-xs bg-[#0d0814]">
      <div className="flex items-center justify-between">
        <span className="text-purple-300 uppercase tracking-wider text-[11px]">Scene Intelligence Pipeline</span>
        <span className="rounded-full bg-purple-500/15 border border-purple-400/30 px-2.5 py-0.5 text-[10px] text-purple-200">
          AMD Hackathon
        </span>
      </div>

      <div className="my-4 space-y-2.5 text-[11px]">
        {[
          { step: '01', name: 'Streaming Frame Extraction', state: 'Done', color: '#22d3ee' },
          { step: '02', name: 'Gemini Scene + Whisper Transcript', state: 'Done', color: '#a855f7' },
          { step: '03', name: 'Gemma Quality Director & Auto-Fallback', state: 'Verified', color: '#10b981' },
        ].map((row) => (
          <div key={row.step} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-center gap-2.5">
              <span className="text-slate-500">{row.step}</span>
              <span className="text-slate-200">{row.name}</span>
            </div>
            <span style={{ color: row.color }} className="text-[10px] uppercase">{row.state}</span>
          </div>
        ))}
      </div>

      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
        <div className="h-full w-11/12 rounded-full" style={{ background: accent }} />
      </div>
    </div>
  )
}
