import { useEffect, useState } from 'react'

import type { V3ProjectPreviewKind } from './v3Data'

type V3InteractiveDemoProps = {
  kind: V3ProjectPreviewKind
}

function KryinCraftDemo() {
  const [status, setStatus] = useState<'online' | 'restarting' | 'offline'>('online')
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState<string[]>([
    '[00:12:04] [Agent] Connected outbound to Supabase (7s idle / 0.5s burst)',
    '[00:12:05] [Paper 26.3] Server listening on TCP 25565 · Geyser UDP 19132',
    '[00:12:08] [Done] Indian Node ready · Type "help", "list", "tps", or "say hi"',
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
      pushLog('[Warn] Server is offline. Click Start or type "start".')
      return
    }
    if (lower === 'help') {
      pushLog('[Commands] list · tps · status · say <msg> · restart · stop · start · clear')
    } else if (lower === 'list') {
      pushLog('[Paper] Online players (2/20): ArthOfficial (18ms), KryinBot (24ms)')
    } else if (lower === 'tps') {
      pushLog('[Spark] TPS (1m / 5m / 15m): 20.0, 20.0, 19.98 · Heap: 2.1 / 4.0 GB')
    } else if (lower === 'status') {
      pushLog('[Agent] Indian Node (Android/Termux) · 0 inbound ports · Polling -96% quota')
    } else if (lower.startsWith('say ')) {
      pushLog(`[Server] ${cmd.slice(4)}`)
    } else if (lower === 'stop') {
      setStatus('offline')
      pushLog('[Paper] Saved chunks and stopped gracefully via local RCON.')
    } else if (lower === 'start') {
      setStatus('online')
      pushLog('[Paper] Started Paper 26.3 + Geyser Bedrock tunnel.')
    } else if (lower === 'restart') {
      setStatus('restarting')
      pushLog('[Agent] Graceful RCON restart requested...')
      window.setTimeout(() => {
        setStatus('online')
        pushLog('[Done] Server back online (20.0 TPS).')
      }, 900)
    } else {
      pushLog(`[RCON] Executed "${cmd}" on Paper 26.3`)
    }
  }

  return (
    <div className="h-full w-full bg-[#060607] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{
              background: status === 'online' ? '#22c55e' : status === 'restarting' ? '#f59e0b' : '#ef4444',
            }}
          />
          <span className="uppercase tracking-wider text-[11px] text-white/80">
            Indian Node · {status}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => runCommand('start')}
            className="px-2.5 py-1 rounded border border-white/15 text-[10px] uppercase hover:bg-white hover:text-black transition-colors"
          >
            Start
          </button>
          <button
            type="button"
            onClick={() => runCommand('restart')}
            className="px-2.5 py-1 rounded border border-white/15 text-[10px] uppercase hover:bg-white hover:text-black transition-colors"
          >
            Restart
          </button>
          <button
            type="button"
            onClick={() => runCommand('stop')}
            className="px-2.5 py-1 rounded border border-white/15 text-[10px] uppercase hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors"
          >
            Stop
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto my-3 space-y-1.5 text-[11px] text-white/75 leading-relaxed pr-1">
        {logs.length ? logs.map((line, i) => <div key={i}>{line}</div>) : <div className="text-white/30">Console cleared.</div>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          runCommand(input)
          setInput('')
        }}
        className="flex items-center gap-2 border-t border-white/10 pt-3"
      >
        <span className="text-[#8B5CF6]">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Try "tps", "list", "say hello"...'
          className="flex-1 bg-transparent text-white placeholder:text-white/30 focus:outline-none text-xs"
        />
        <button
          type="submit"
          className="px-3 py-1 rounded bg-white text-black text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform"
        >
          Send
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
      const ms = 112 + Math.floor(Math.random() * 68)
      setRuns((prev) => [
        { status: '200 OK', ms, msg: 'Supabase awake · 60-day inactivity timer reset' },
        ...prev.slice(0, 3),
      ])
      setPinging(false)
    }, 420)
  }

  return (
    <div className="h-full w-full bg-[#060607] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="text-white/80 uppercase tracking-wider text-[11px]">Workflow Generator Sandbox</span>
        <div className="flex items-center gap-2">
          <select
            value={cron}
            onChange={(e) => setCron(e.target.value)}
            aria-label="Cron schedule"
            className="bg-[#111] border border-white/15 rounded px-2 py-1 text-[10px] text-white"
          >
            <option value="0 6 */3 * *">Every 3 days</option>
            <option value="0 6 * * *">Daily</option>
            <option value="0 */12 * * *">Every 12 hours</option>
          </select>
          <button
            type="button"
            onClick={triggerPing}
            disabled={pinging}
            className="px-3 py-1 rounded bg-white text-black text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform"
          >
            {pinging ? 'Pinging...' : 'Test Ping'}
          </button>
        </div>
      </div>

      <pre className="my-3 rounded-lg bg-[#0d0d0f] border border-white/10 p-3 text-[10.5px] text-white/75 overflow-x-auto leading-relaxed">
{`on:
  schedule:
    - cron: "${cron}"
permissions: { contents: write }
steps:
  - run: node scripts/ping-targets.mjs
  - run: git commit -m "chore(keepalive) [skip ci]"`}
      </pre>

      <div className="space-y-1.5 border-t border-white/10 pt-2.5 text-[11px]">
        {runs.map((r, i) => (
          <div key={i} className="flex items-center justify-between text-white/75">
            <span className="text-emerald-400">{r.status} · {r.ms}ms</span>
            <span className="text-white/45 truncate ml-3">{r.msg}</span>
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
    <div className="h-full w-full bg-[#060a14] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-400/20 pb-3">
        <div className="flex items-center gap-1.5">
          {(['hello', 'fib', 'stars'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setPreset(k)
                setOutput('Ready — press Run (Ctrl+F9).')
              }}
              className={`px-2.5 py-1 rounded text-[10px] uppercase border transition-colors ${
                preset === k ? 'bg-blue-600 border-blue-500 text-white' : 'border-white/15 text-white/60 hover:text-white'
              }`}
            >
              {k}.cpp
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOutput(snippets[preset].out)}
          className="px-3 py-1 rounded bg-white text-black text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform"
        >
          Run (Ctrl+F9)
        </button>
      </div>

      <pre className="my-3 rounded-lg bg-[#0b1f52] border border-blue-400/30 p-3 text-[11px] text-blue-100 leading-relaxed overflow-x-auto">
        {snippets[preset].code}
      </pre>

      <pre className="rounded-lg bg-black border border-white/10 p-3 text-[11px] text-emerald-300 leading-relaxed whitespace-pre-wrap">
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
    <div className="h-full w-full bg-[#060607] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="uppercase tracking-wider text-[11px] text-white/80">Dynamic QR Session · CS-301</span>
        <span className="text-[11px] text-[#8B5CF6]">Rotates in {seconds}s</span>
      </div>

      <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4 text-center">
          <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Active Signed Token</div>
          <div className="text-lg font-bold tracking-wider text-white">{token}</div>
          <div className="mt-3 h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-[#8B5CF6] transition-all duration-300" style={{ width: `${(seconds / 15) * 100}%` }} />
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-white/45 text-[10px] uppercase tracking-widest">Live Attendance Rate</div>
          <div className="text-3xl font-bold text-white">{pct}%</div>
          <div className="text-white/55 text-[11px]">{present} / {total} students verified</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => setPresent((p) => (p < total ? p + 1 : 52))}
          className="px-3 py-1.5 rounded bg-white text-black text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform"
        >
          Simulate Student Scan
        </button>
        <button
          type="button"
          onClick={rotateToken}
          className="px-3 py-1.5 rounded border border-white/20 text-white/80 text-[10px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
        >
          Rotate QR Now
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
    <div className="h-full w-full bg-[#060607] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="uppercase tracking-wider text-[11px] text-white/80">RBAC Staff Permission Inspector</span>
        <span className="text-amber-300 text-[11px]">balancedguild.com</span>
      </div>

      <div className="flex flex-wrap gap-2 my-3">
        {(['Owner', 'Manager', 'Moderator', 'Helper'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider border transition-colors ${
              role === r ? 'bg-white text-black border-white font-semibold' : 'border-white/15 text-white/60 hover:text-white'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 flex-1">
        {perms[role].map((p) => (
          <div key={p} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[11px] text-white/80 flex items-center gap-2">
            <span className="text-amber-400">✓</span>
            <span>{p}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 pt-2.5 mt-3 text-[10px] uppercase tracking-wider text-white/40 flex justify-between">
        <span>Modes: Duels · Crystal PvP · Manhunt · FFA</span>
        <span>SQLite + Workers</span>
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
    <div className="h-full w-full bg-[#060607] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="uppercase tracking-wider text-[11px] text-white/80">Agentic Caption Pipeline</span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % stages.length)}
          className="px-3 py-1 rounded bg-white text-black text-[10px] font-semibold uppercase tracking-wider active:scale-95 transition-transform"
        >
          Next Stage →
        </button>
      </div>

      <div className="space-y-2 my-3 flex-1">
        {stages.map((st, idx) => (
          <button
            key={st.label}
            type="button"
            onClick={() => setStep(idx)}
            className={`w-full text-left rounded-lg border p-3 transition-colors ${
              idx === step ? 'border-[#8B5CF6] bg-[#6D28D9]/15 text-white' : 'border-white/10 bg-white/[0.02] text-white/50 hover:text-white/80'
            }`}
          >
            <div className="text-[11px] font-semibold">{st.label}</div>
            <div className="text-[11px] mt-1 opacity-80">{st.detail}</div>
          </button>
        ))}
      </div>

      <div className="border-t border-white/10 pt-2.5 text-[10px] uppercase tracking-wider text-white/40 flex justify-between">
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
