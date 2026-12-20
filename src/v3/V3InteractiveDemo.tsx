import { useEffect, useState } from 'react'
import {
  Activity,
  Check,
  ChevronRight,
  Play,
  QrCode,
  RotateCw,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Terminal,
  UserCheck,
} from 'lucide-react'

import type { V3ProjectPreviewKind } from './v3Data'

type V3InteractiveDemoProps = {
  kind: V3ProjectPreviewKind
}

function KryinCraftDemo() {
  const [status, setStatus] = useState<'online' | 'restarting' | 'offline'>('online')
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState<string[]>([
    '[00:12:04] [Agent] Connected outbound to Supabase (7s idle / 0.5s burst)',
    '[00:12:05] [Paper 26.3] Listening on TCP 25565 · Geyser UDP 19132',
    '[00:12:08] [Done] Indian Node ready — try "tps", "list", "status", or "say hi"',
  ])

  const pushLog = (line: string) => {
    const ts = new Date().toTimeString().slice(0, 8)
    setLogs((prev) => [...prev.slice(-7), `[${ts}] ${line}`])
  }

  const runCommand = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    pushLog(`> ${cmd}`)
    const lower = cmd.toLowerCase()
    if (lower === 'clear') {
      setLogs([])
      return
    }
    if (status === 'offline' && lower !== 'start') {
      pushLog('[Warn] Server offline. Press Start or type "start".')
      return
    }
    if (lower === 'help') {
      pushLog('[Commands] list · tps · status · say <msg> · restart · stop · start · clear')
    } else if (lower === 'list') {
      pushLog('[Paper] Online players (2/20): ArthOfficial (18ms), KryinBot (24ms)')
    } else if (lower === 'tps') {
      pushLog('[Spark] TPS: 20.0, 20.0, 19.98 · Heap: 2.1 / 4.0 GB')
    } else if (lower === 'status') {
      pushLog('[Agent] Indian Node (Android/Termux) · 0 inbound ports · -96% Vercel calls')
    } else if (lower.startsWith('say ')) {
      pushLog(`[Server] ${cmd.slice(4)}`)
    } else if (lower === 'stop') {
      setStatus('offline')
      pushLog('[Paper] Saved chunks and stopped cleanly via local RCON.')
    } else if (lower === 'start') {
      setStatus('online')
      pushLog('[Paper] Started Paper 26.3 + Geyser Bedrock tunnel.')
    } else if (lower === 'restart') {
      setStatus('restarting')
      pushLog('[Agent] Graceful RCON restart queued...')
      window.setTimeout(() => {
        setStatus('online')
        pushLog('[Done] Server back online (20.0 TPS).')
      }, 850)
    } else {
      pushLog(`[RCON] Executed "${cmd}" on Paper 26.3`)
    }
  }

  return (
    <div className="h-full w-full bg-[#111214] text-zinc-100 p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span
            className="h-2 w-2 rounded-full"
            style={{
              background: status === 'online' ? '#10b981' : status === 'restarting' ? '#f59e0b' : '#ef4444',
            }}
          />
          <span className="uppercase tracking-wider text-[11px] text-zinc-200">
            Indian Node · {status}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => runCommand('start')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-white/15 text-[10px] uppercase hover:bg-white hover:text-black active:scale-95 transition-[transform,background-color,color] duration-150"
          >
            <Play className="w-2.5 h-2.5" /> Start
          </button>
          <button
            type="button"
            onClick={() => runCommand('restart')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-white/15 text-[10px] uppercase hover:bg-white hover:text-black active:scale-95 transition-[transform,background-color,color] duration-150"
          >
            <RotateCw className="w-2.5 h-2.5" /> Restart
          </button>
          <button
            type="button"
            onClick={() => runCommand('stop')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-white/15 text-[10px] uppercase hover:bg-rose-500 hover:border-rose-500 hover:text-white active:scale-95 transition-[transform,background-color,color] duration-150"
          >
            <Square className="w-2.5 h-2.5" /> Stop
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto my-3 space-y-1.5 text-[11px] text-zinc-300 leading-relaxed pr-1">
        {logs.length ? logs.map((line, i) => <div key={i}>{line}</div>) : <div className="text-zinc-500">Console cleared.</div>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          runCommand(input)
          setInput('')
        }}
        className="flex items-center gap-2 border-t border-white/10 pt-3"
      >
        <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Type "tps", "list", "say hello"...'
          className="flex-1 bg-transparent text-white placeholder:text-zinc-500 focus:outline-none text-xs"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-white text-black text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
        >
          <Send className="w-2.5 h-2.5" /> Send
        </button>
      </form>
    </div>
  )
}

function SupabasePingerDemo() {
  const [cron, setCron] = useState('0 6 */3 * *')
  const [pinging, setPinging] = useState(false)
  const [runs, setRuns] = useState([
    { status: '200 OK', ms: 138, msg: 'REST /heartbeat + data/status.json [skip ci]' },
  ])

  const triggerPing = () => {
    setPinging(true)
    window.setTimeout(() => {
      const ms = 108 + Math.floor(Math.random() * 64)
      setRuns((prev) => [
        { status: '200 OK', ms, msg: 'Supabase awake · 60-day inactivity timer reset' },
        ...prev.slice(0, 3),
      ])
      setPinging(false)
    }, 380)
  }

  return (
    <div className="h-full w-full bg-[#ffffff] text-[#111113] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e4de] pb-3">
        <span className="inline-flex items-center gap-2 text-[#111113] font-semibold uppercase tracking-wider text-[11px]">
          <Activity className="w-3.5 h-3.5 text-emerald-600" />
          Workflow Sandbox
        </span>
        <div className="flex items-center gap-2">
          <select
            value={cron}
            onChange={(e) => setCron(e.target.value)}
            aria-label="Cron schedule"
            className="bg-[#f5f4f0] border border-[#dfddd6] rounded-md px-2 py-1 text-[11px] text-[#111113]"
          >
            <option value="0 6 */3 * *">Every 3 days</option>
            <option value="0 6 * * *">Daily</option>
            <option value="0 */12 * * *">Every 12 hours</option>
          </select>
          <button
            type="button"
            onClick={triggerPing}
            disabled={pinging}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
          >
            <Play className="w-2.5 h-2.5" />
            {pinging ? 'Pinging...' : 'Test Ping'}
          </button>
        </div>
      </div>

      <pre className="my-3 rounded-xl bg-[#f7f6f2] border border-[#e6e4de] p-3.5 text-[10.5px] text-[#27272a] overflow-x-auto leading-relaxed">
{`on:
  schedule:
    - cron: "${cron}"
permissions: { contents: write }
steps:
  - run: node scripts/ping-targets.mjs
  - run: git commit -m "chore(keepalive) [skip ci]"`}
      </pre>

      <div className="space-y-1.5 border-t border-[#e6e4de] pt-2.5 text-[11px]">
        {runs.map((r, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
              <Check className="w-3 h-3" /> {r.status} · {r.ms}ms
            </span>
            <span className="text-[#71717a] truncate ml-3">{r.msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TurboCDemo() {
  const [preset, setPreset] = useState<'hello' | 'fib' | 'stars'>('hello')
  const [output, setOutput] = useState<string>('Ready — press Run (Ctrl+F9) to inject & compile.')

  const snippets = {
    hello: {
      code: '#include <iostream.h>\nvoid main() {\n  cout << "Turbo C++ 3.2 in WebAssembly!";\n}',
      out: 'Turbo C++ 3.2 in WebAssembly!\n[Injected to TURBOC3/BIN/CODE.CPP in 0.28s]',
    },
    fib: {
      code: '// Fibonacci (first 8 terms)\nint a=0, b=1;\nfor(int i=0;i<8;i++){ cout<<a<<" "; ... }',
      out: '0 1 1 2 3 5 8 13\n[Compiled: 0 errors · 0 warnings]',
    },
    stars: {
      code: '// Pyramid pattern\nfor(int i=1;i<=4;i++) printStars(i);',
      out: '*\n**\n***\n****\n[Exited cleanly in DOSBox WASM]',
    },
  }

  return (
    <div className="h-full w-full bg-[#0b152a] text-blue-100 p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-300/20 pb-3">
        <div className="flex items-center gap-1.5">
          {(['hello', 'fib', 'stars'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setPreset(k)
                setOutput('Ready — press Run (Ctrl+F9).')
              }}
              className={`px-2.5 py-1 rounded-md text-[10px] uppercase border transition-colors ${
                preset === k ? 'bg-blue-600 border-blue-500 text-white' : 'border-white/15 text-blue-200/70 hover:text-white'
              }`}
            >
              {k}.cpp
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOutput(snippets[preset].out)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white text-[#0b152a] text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
        >
          <Play className="w-2.5 h-2.5" /> Run (Ctrl+F9)
        </button>
      </div>

      <pre className="my-3 rounded-xl bg-[#112554] border border-blue-400/25 p-3.5 text-[11px] text-blue-50 leading-relaxed overflow-x-auto">
        {snippets[preset].code}
      </pre>

      <pre className="rounded-xl bg-[#050811] border border-white/10 p-3 text-[11px] text-emerald-300 leading-relaxed whitespace-pre-wrap">
        {output}
      </pre>
    </div>
  )
}

function SmartCampusDemo() {
  const [token, setToken] = useState('QR-84F2-A91C')
  const [present, setPresent] = useState(56)
  const [seconds, setSeconds] = useState(15)
  const total = 60

  const rotateToken = () => {
    const hex = Math.random().toString(16).slice(2, 10).toUpperCase()
    setToken(`QR-${hex.slice(0, 4)}-${hex.slice(4, 8)}`)
    setSeconds(15)
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          const hex = Math.random().toString(16).slice(2, 10).toUpperCase()
          setToken(`QR-${hex.slice(0, 4)}-${hex.slice(4, 8)}`)
          return 15
        }
        return s - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const pct = ((present / total) * 100).toFixed(1)

  return (
    <div className="h-full w-full bg-white text-[#111113] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between border-b border-[#e6e4de] pb-3">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-[11px] font-semibold">
          <QrCode className="w-3.5 h-3.5 text-[#2563eb]" />
          Dynamic QR · CS-301
        </span>
        <span className="text-[11px] text-[#2563eb] font-medium">Rotates in {seconds}s</span>
      </div>

      <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="rounded-xl border border-[#e6e4de] bg-[#f7f6f2] p-4 text-center">
          <div className="text-[10px] uppercase tracking-widest text-[#71717a] mb-1">Active Signed Token</div>
          <div className="text-lg font-bold tracking-wider text-[#111113]">{token}</div>
          <div className="mt-3 h-1.5 w-full bg-[#e6e4de] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2563eb] transition-[width] duration-300"
              style={{ width: `${(seconds / 15) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-[#71717a] text-[10px] uppercase tracking-widest">Live Attendance Rate</div>
          <div className="text-3xl font-bold text-[#111113]">{pct}%</div>
          <div className="text-[#52525b] text-[11px]">{present} / {total} students verified</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[#e6e4de] pt-3">
        <button
          type="button"
          onClick={() => setPresent((p) => (p < total ? p + 1 : 52))}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
        >
          <UserCheck className="w-3 h-3" /> Simulate Scan
        </button>
        <button
          type="button"
          onClick={rotateToken}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#d4d1c9] text-[#27272a] text-[10px] uppercase tracking-wider hover:bg-[#f4f3ef] active:scale-95 transition-[transform,background-color] duration-150"
        >
          <RotateCw className="w-3 h-3" /> Rotate QR
        </button>
      </div>
    </div>
  )
}

function BalanceGuildDemo() {
  const [role, setRole] = useState<'Owner' | 'Manager' | 'Moderator' | 'Helper'>('Owner')
  const perms: Record<typeof role, string[]> = {
    Owner: ['Full Staff Panel', 'Audit Log', 'Moderation & Bans', 'Status & Polls'],
    Manager: ['Lower-Rank Roles', 'Moderation & Bans', 'Status Updates', 'Community Polls'],
    Moderator: ['Player Moderation', 'Mute & Kick Queue', 'Appeal Review'],
    Helper: ['Staff Overview', 'Chat Assistance', 'Ticket Triage'],
  }

  return (
    <div className="h-full w-full bg-white text-[#111113] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between border-b border-[#e6e4de] pb-3">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-[11px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
          RBAC Permission Matrix
        </span>
        <span className="text-amber-700 text-[11px] font-medium">balancedguild.com</span>
      </div>

      <div className="flex flex-wrap gap-2 my-3">
        {(['Owner', 'Manager', 'Moderator', 'Helper'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider border active:scale-95 transition-[transform,background-color,color] duration-150 ${
              role === r ? 'bg-[#111113] text-white border-[#111113] font-semibold' : 'border-[#dfddd6] text-[#52525b] hover:text-[#111113]'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 flex-1">
        {perms[role].map((p) => (
          <div key={p} className="rounded-lg border border-[#e6e4de] bg-[#faf9f6] px-3 py-2.5 text-[11px] text-[#27272a] flex items-center gap-2">
            <Check className="w-3 h-3 text-emerald-600 shrink-0" />
            <span>{p}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-[#e6e4de] pt-2.5 mt-3 text-[10px] uppercase tracking-wider text-[#71717a] flex justify-between">
        <span>Duels · Crystal PvP · Manhunt · FFA</span>
        <span>Node 24 + SQLite</span>
      </div>
    </div>
  )
}

function CaptionDemo() {
  const [step, setStep] = useState(0)
  const stages = [
    { label: '01 · Frame Extraction', detail: 'Streaming keyframes sampled at adaptive scene cuts (1.4s)' },
    { label: '02 · Gemini Scene Intel', detail: 'Detected: studio demo · pacing: energetic · speaker emphasis' },
    { label: '03 · Gemma Quality Director', detail: 'Refined timing & contrast → "Ship real systems, not slide decks."' },
  ]

  return (
    <div className="h-full w-full bg-white text-[#111113] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between border-b border-[#e6e4de] pb-3">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-[11px] font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-violet-600" />
          Agentic Caption Pipeline
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % stages.length)}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
        >
          Next Stage <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      <div className="space-y-2 my-3 flex-1">
        {stages.map((st, idx) => (
          <button
            key={st.label}
            type="button"
            onClick={() => setStep(idx)}
            className={`w-full text-left rounded-xl border p-3 transition-[background-color,border-color,color] duration-180 ${
              idx === step
                ? 'border-[#111113] bg-[#111113] text-white'
                : 'border-[#e6e4de] bg-[#faf9f6] text-[#52525b] hover:border-[#c8c5bc]'
            }`}
          >
            <div className="text-[11px] font-semibold">{st.label}</div>
            <div className="text-[11px] mt-1 opacity-80">{st.detail}</div>
          </button>
        ))}
      </div>

      <div className="border-t border-[#e6e4de] pt-2.5 text-[10px] uppercase tracking-wider text-[#71717a] flex justify-between">
        <span>AMD Developer Hackathon</span>
        <span>Gemini + Gemma Auto-Fallback</span>
      </div>
    </div>
  )
}

export default function V3InteractiveDemo({ kind }: V3InteractiveDemoProps) {
  switch (kind) {
    case 'kryincraft':
      return <KryinCraftDemo />
    case 'pinger':
      return <SupabasePingerDemo />
    case 'turboc':
      return <TurboCDemo />
    case 'attendance':
      return <SmartCampusDemo />
    case 'balanceguild':
      return <BalanceGuildDemo />
    case 'caption':
      return <CaptionDemo />
  }
}
