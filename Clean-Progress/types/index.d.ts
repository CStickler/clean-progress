export type Phase = 'plan' | 'design' | 'delegate' | 'review' | 'close'

export type PlannedTask = {
  title: string
  tier: string
  after: number[]
}

export type Flow = {
  title: string
  total: number
  done: number
  running: number
  phase: Phase
  isFinished: boolean
  tasks: PlannedTask[]
}

export type AgentStatus = 'running' | 'done' | 'failed'

export type AgentRun = {
  id: string
  agentId?: string
  type: string
  description: string
  model: string
  effort?: string
  status: AgentStatus
  startedAt: number
  endedAt?: number
  contextTokens: number
  contextMax: number
  tokens: number
  costUsd: number
  steps: number
  round: number
  /** Self-reported by the worker through the `step` tool. */
  stepDone?: number
  stepTotal?: number
  stepNote?: string
}

/** The main session's own job, reported with the `step` tool (no agentId). */
export type Lead = {
  title: string
  done: number
  total: number
  note?: string
  isFinished: boolean
  startedAt: number
  endedAt?: number
  /** Started by the mod itself (autoJobs), not by a step call; closes when the turn ends. */
  auto?: boolean
}

/** A git commit, push or pull the main session ran: its own row under the Lead session. */
export type GitJob = Lead & {
  id: string
  failed?: boolean
  /** The shell command, shown in the row's > view. */
  command?: string
}

/** One line of a session's thoughts: a tool call it made, or a piece of its reasoning. */
export type LogEntry = {
  id: string
  at: number
  /** A tool call, a piece of reasoning, or a note the session reported with `step`. */
  kind: 'tool' | 'thinking' | 'note'
  tool?: string
  text: string
  status?: 'running' | 'ok' | 'error'
}

export type Panel = {
  isCompact: boolean
  isDoneCollapsed: boolean
  autoOpenedFor: string
  /** Sections folded by a click on their heading: 'lead', 'git', 'sub'. */
  collapsed?: Record<string, boolean>
}

declare module 'claude-code' {
  interface PluginState {
    'clean-progress': {
      flow: Flow | null
      agents: AgentRun[]
      panel: Panel
      now: number
      lead: Lead | null
      /** The last few git commit/push/pull runs, newest last. */
      git: GitJob[]
      /** Thoughts per session: 'lead' or a subagent's agentId. */
      logs: Record<string, LogEntry[]>
      /** Whose thoughts are shown above the prompt, if anyone's. */
      shown: string | null
    }
  }
}
