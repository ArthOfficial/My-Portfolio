import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  Activity,
  Check,
  ChevronRight,
  Cpu,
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
import { EASE_OUT } from './v3Motion'

type V3InteractiveDemoProps = {
  kind: V3ProjectPreviewKind
}

function KryinCraftDemo() {
  const [status, setStatus] = useState<'online' | 'restarting' | 'offline'>('online')
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState<string[]>([
    '[00:12:04] [Agent] Outbound HTTPS connected (7s idle / 0.5s burst)',
    '[00:12:05] [Paper 26.3] Listening TCP 25565 · Geyser UDP 19132',
    '[00:12:08] [Ready] Indian Node online — try "tps", "list", or "say hi"',
  ])

  const pushLog = (line: string) => {
    const ts = new Date().toTimeString().slice(0, 8)
    setLogs((prev) => [...prev.slice(-6), `[${ts}] ${line}`])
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
      pushLog('[Warn] Node offline. Click Start or type "start".')
      return
    }
    if (lower === 'help') {
      pushLog('[Help] list · tps · status · say <msg> · restart · stop · start')
    } else if (lower === 'list') {
      pushLog('[Paper] Online (2/20): ArthOfficial (18ms), KryinBot (24ms)')
    } else if (lower === 'tps') {
      pushLog('[Spark] TPS: 20.0, 20.0, 19.98 · RAM: 2.1 / 4.0 GB')
    } else if (lower === 'status') {
      pushLog('[Agent] Termux Node · 0 inbound ports · -96% Vercel invocations')
    } else if (lower.startsWith('say ')) {
      pushLog(`[Server] ${cmd.slice(4)}`)
    } else if (lower === 'stop') {
      setStatus('offline')
      pushLog('[Paper] Chunks saved & stopped cleanly via local RCON.')
    } else if (lower === 'start') {
      setStatus('online')
      pushLog('[Paper] Started Paper 26.3 + Geyser cross-play tunnel.')
    } else if (lower === 'restart') {
      setStatus('restarting')
      pushLog('[Agent] Graceful RCON restart queued...')
      window.setTimeout(() => {
        setStatus('online')
        pushLog('[Done] Node back online at 20.0 TPS.')
      }, 750)
    } else {
      pushLog(`[RCON] Executed "${cmd}" on Paper 26.3`)
    }
  }

  return (
    <div className="h-full w-full bg-white text-[#111113] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      {/* Top Status & Quick Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ecebe6] pb-3">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
            <Terminal className="w-3.5 h-3.5 text-emerald-700" />
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{
              background: status === 'online' ? '#10b981' : status === 'restarting' ? '#f59e0b' : '#ef4444',
            }}
          />
          <span className="uppercase tracking-wider text-[11px] font-semibold text-[#111113]">
            Indian Node · {status}
          </span>
          <span className="hidden sm:inline-flex rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            20.0 TPS
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => runCommand('start')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f7f6f2] border border-[#e3e1da] text-[#111113] text-[10px] font-semibold uppercase hover:bg-emerald-600 hover:border-emerald-600 hover:text-white active:scale-95 transition-[transform,background-color,border-color,color] duration-150"
          >
            <Play className="w-2.5 h-2.5" /> Start
          </button>
          <button
            type="button"
            onClick={() => runCommand('restart')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f7f6f2] border border-[#e3e1da] text-[#111113] text-[10px] font-semibold uppercase hover:bg-[#111113] hover:border-[#111113] hover:text-white active:scale-95 transition-[transform,background-color,border-color,color] duration-150"
          >
            <RotateCw className="w-2.5 h-2.5" /> Restart
          </button>
          <button
            type="button"
            onClick={() => runCommand('stop')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f7f6f2] border border-[#e3e1da] text-[#111113] text-[10px] font-semibold uppercase hover:bg-rose-600 hover:border-rose-600 hover:text-white active:scale-95 transition-[transform,background-color,border-color,color] duration-150"
          >
            <Square className="w-2.5 h-2.5" /> Stop
          </button>
        </div>
      </div>

      {/* Light Studio Log Paper */}
      <div className="flex-1 overflow-y-auto my-3 rounded-xl bg-[#faf9f6] border border-[#e8e6e0] p-3 space-y-1.5 text-[11px] text-[#3f3f46] leading-relaxed">
        {logs.length ? (
          logs.map((line, i) => (
            <div
              key={`${i}-${line.slice(0, 12)}`}
              className={line.includes('> ') ? 'text-[#2563eb] font-semibold' : ''}
            >
              {line}
            </div>
          ))
        ) : (
          <div className="text-[#a1a1aa]">Console cleared. Type &quot;help&quot; for commands.</div>
        )}
      </div>

      {/* Quick Command Chips + Input */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {['tps', 'list', 'status', 'say hello'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => runCommand(preset)}
              className="rounded-md bg-[#f5f4f0] border border-[#e5e3dc] px-2 py-0.5 text-[10px] text-[#52525b] hover:text-[#111113] hover:border-[#c8c5bc] active:scale-95 transition-[transform,color,border-color] duration-150"
            >
              {preset}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            runCommand(input)
            setInput('')
          }}
          className="flex items-center gap-2 border-t border-[#ecebe6] pt-2.5"
        >
          <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Type "tps", "list", "say hello"...'
            className="flex-1 bg-transparent text-[#111113] placeholder:text-[#a1a1aa] focus:outline-none text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
          >
            <Send className="w-2.5 h-2.5" /> Send
          </button>
        </form>
      </div>
    </div>
  )
}

function SupabasePingerDemo() {
  const [cron, setCron] = useState('0 6 */3 * *')
  const [pinging, setPinging] = useState(false)
  const [runs, setRuns] = useState([
    { status: '200 OK', ms: 132, msg: 'REST /heartbeat + data/status.json [skip ci]' },
    { status: '200 OK', ms: 148, msg: 'Keepalive guard verified · 60d clock reset' },
  ])

  const triggerPing = () => {
    setPinging(true)
    window.setTimeout(() => {
      const ms = 104 + Math.floor(Math.random() * 58)
      setRuns((prev) => [
        { status: '200 OK', ms, msg: 'Supabase awake · 60-day inactivity timer reset' },
        ...prev.slice(0, 2),
      ])
      setPinging(false)
    }, 340)
  }

  return (
    <div className="h-full w-full bg-white text-[#111113] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ecebe6] pb-3">
        <span className="inline-flex items-center gap-2 text-[#111113] font-semibold uppercase tracking-wider text-[11px]">
          <span className="w-6 h-6 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 text-teal-700" />
          </span>
          Workflow Generator
        </span>
        <div className="flex items-center gap-2">
          <select
            value={cron}
            onChange={(e) => setCron(e.target.value)}
            aria-label="Cron schedule"
            className="bg-[#f7f6f2] border border-[#e3e1da] rounded-lg px-2.5 py-1 text-[11px] text-[#111113]"
          >
            <option value="0 6 */3 * *">Every 3 days</option>
            <option value="0 6 * * *">Daily</option>
            <option value="0 */12 * * *">Every 12 hours</option>
          </select>
          <button
            type="button"
            onClick={triggerPing}
            disabled={pinging}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
          >
            <Play className="w-2.5 h-2.5" />
            {pinging ? 'Pinging...' : 'Test Ping'}
          </button>
        </div>
      </div>

      <pre className="my-3 rounded-xl bg-[#faf9f6] border border-[#e8e6e0] p-3.5 text-[10.5px] text-[#27272a] overflow-x-auto leading-relaxed">
{`on:
  schedule:
    - cron: "${cron}"
permissions: { contents: write }
steps:
  - run: node scripts/ping-targets.mjs
  - run: git commit -m "chore(keepalive) [skip ci]"`}
      </pre>

      <div className="space-y-1.5 border-t border-[#ecebe6] pt-2.5 text-[11px]">
        {runs.map((r, i) => (
          <div key={i} className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold shrink-0">
              <Check className="w-3 h-3" /> {r.status} · {r.ms}ms
            </span>
            <span className="text-[#71717a] truncate">{r.msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TurboCDemo() {
  const [preset, setPreset] = useState<'hello' | 'fib' | 'stars'>('hello')
  const [output, setOutput] = useState<string>('Ready — press Run (Ctrl+F9) to inject into WASM DOSBox.')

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
    <div className="h-full w-full bg-white text-[#111113] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ecebe6] pb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center mr-1">
            <Cpu className="w-3.5 h-3.5 text-[#2563eb]" />
          </span>
          {(['hello', 'fib', 'stars'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setPreset(k)
                setOutput('Ready — press Run (Ctrl+F9).')
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase border transition-[background-color,border-color,color] duration-150 ${
                preset === k
                  ? 'bg-[#2563eb] border-[#2563eb] text-white'
                  : 'bg-[#f7f6f2] border-[#e3e1da] text-[#52525b] hover:text-[#111113]'
              }`}
            >
              {k}.cpp
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOutput(snippets[preset].out)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
        >
          <Play className="w-2.5 h-2.5" /> Run (Ctrl+F9)
        </button>
      </div>

      {/* Crisp Cobalt-Tinted Classic Code Sheet inside Light Frame */}
      <pre className="my-3 rounded-xl bg-[#eff5ff] border border-[#cde0ff] p-3.5 text-[11px] text-[#1e3a8a] leading-relaxed overflow-x-auto font-medium">
        {snippets[preset].code}
      </pre>

      <pre className="rounded-xl bg-[#faf9f6] border border-[#e8e6e0] p-3 text-[11px] text-emerald-700 leading-relaxed whitespace-pre-wrap">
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
      <div className="flex items-center justify-between border-b border-[#ecebe6] pb-3">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-[11px] font-semibold">
          <span className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center">
            <QrCode className="w-3.5 h-3.5 text-indigo-600" />
          </span>
          Dynamic QR · CS-301
        </span>
        <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-[10px] text-indigo-700 font-semibold">
          Rotates in {seconds}s
        </span>
      </div>

      <div className="my-3 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="rounded-xl border border-[#e6e4de] bg-[#faf9f6] p-4 text-center">
          <div className="text-[10px] uppercase tracking-widest text-[#71717a] mb-1">Active Signed Token</div>
          <div className="text-lg font-bold tracking-wider text-[#111113]">{token}</div>
          <div className="mt-3 h-1.5 w-full bg-[#e6e4de] rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-[width] duration-300"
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

      <div className="flex flex-wrap items-center gap-2 border-t border-[#ecebe6] pt-3">
        <button
          type="button"
          onClick={() => setPresent((p) => (p < total ? p + 1 : 52))}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
        >
          <UserCheck className="w-3 h-3" /> Simulate Scan
        </button>
        <button
          type="button"
          onClick={rotateToken}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4d1c9] text-[#27272a] text-[10px] font-semibold uppercase tracking-wider hover:bg-[#f4f3ef] active:scale-95 transition-[transform,background-color] duration-150"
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
      <div className="flex items-center justify-between border-b border-[#ecebe6] pb-3">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-[11px] font-semibold">
          <span className="w-6 h-6 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
          </span>
          RBAC Permission Matrix
        </span>
        <span className="text-amber-700 text-[11px] font-semibold">balancedguild.com</span>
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

      <motion.div
        key={role}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: EASE_OUT }}
        className="grid grid-cols-2 gap-2 flex-1"
      >
        {perms[role].map((p) => (
          <div key={p} className="rounded-xl border border-[#e6e4de] bg-[#faf9f6] px-3 py-2.5 text-[11px] text-[#27272a] flex items-center gap-2">
            <Check className="w-3 h-3 text-emerald-600 shrink-0" />
            <span>{p}</span>
          </div>
        ))}
      </motion.div>

      <div className="border-t border-[#ecebe6] pt-2.5 mt-3 text-[10px] uppercase tracking-wider text-[#71717a] flex justify-between">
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
      <div className="flex items-center justify-between border-b border-[#ecebe6] pb-3">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-[11px] font-semibold">
          <span className="w-6 h-6 rounded-lg bg-violet-50 border border-violet-200 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-violet-700" />
          </span>
          Agentic Caption Pipeline
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % stages.length)}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#111113] text-white text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform duration-150"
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
                ? 'border-violet-600 bg-violet-50 text-[#111113]'
                : 'border-[#e6e4de] bg-[#faf9f6] text-[#52525b] hover:border-[#c8c5bc]'
            }`}
          >
            <div className="text-[11px] font-semibold flex items-center justify-between">
              <span>{st.label}</span>
              {idx === step ? <span className="text-[10px] text-violet-700 uppercase">Active</span> : null}
            </div>
            <div className="text-[11px] mt-1 text-[#52525b]">{st.detail}</div>
          </button>
        ))}
      </div>

      <div className="border-t border-[#ecebe6] pt-2.5 text-[10px] uppercase tracking-wider text-[#71717a] flex justify-between">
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
