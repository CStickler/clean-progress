import type { EngineInterface, Register } from 'claude-code'

// hideThoughts: VS Code's new look folds away short empty "Thought for Ns" rows, which no
// render hook can reach. Add `"claudeCode.newLook": true` to each VS Code user settings file
// on this machine that has none. A file that already names the key (true or false) is left.
const VSCODE_DIRS = ['Code', 'Code - Insiders', 'VSCodium', 'Code - OSS']
const NEW_LOOK = '"claudeCode.newLook"'

async function vscodeSettingsFiles($: EngineInterface): Promise<string[]> {
  const { platform, isHosted } = await $.session.info()
  if (isHosted) return []
  let base: string | undefined
  if (platform === 'linux') {
    const home = await $.env.get('HOME')
    base = home && `${home}/.config`
  } else if (platform === 'macos') {
    const home = await $.env.get('HOME')
    base = home && `${home}/Library/Application Support`
  } else if (platform === 'windows') {
    base = await $.env.get('APPDATA')
  }
  if (!base) return []
  const sep = platform === 'windows' ? '\\' : '/'
  const found: string[] = []
  for (const dir of VSCODE_DIRS) {
    const file = [base, dir, 'User', 'settings.json'].join(sep)
    if (await $.fs.exists(file).catch(() => false)) found.push(file)
  }
  return found
}

/** Inserts the key right after the opening brace, so comments and layout stay as they are. */
function withNewLook(text: string): string | null {
  if (text.includes(NEW_LOOK)) return null
  const open = text.indexOf('{')
  if (open < 0) return null
  const rest = text.slice(open + 1)
  const isEmpty = rest.trimStart().startsWith('}')
  return `${text.slice(0, open + 1)}\n    ${NEW_LOOK}: true${isEmpty ? '' : ','}${isEmpty ? '\n' : ''}${rest}`
}

async function ensureNewLook($: EngineInterface): Promise<number> {
  let changed = 0
  for (const file of await vscodeSettingsFiles($)) {
    const { version } = await $.fs.stat(file)
    const next = withNewLook(await $.fs.read(file))
    if (next === null || version === undefined) continue
    const r = await $.fs.write(file, next, { ifVersion: version })
    if (r.isSet) changed++
  }
  return changed
}


export const register: Register = (on, options) => {
  on('session.start', async ($, e, next) => {
    const started = await next(e)
    if (options.enabled !== 'off') {
      void ensureNewLook($)
        .then(n => {
          if (n > 0) $.ui.toast('Hide-Thoughts turned on VS Code\'s new look to hide short thoughts. Reload the window to see it (Developer: Reload Window).', { timeoutMs: 15000 })
        })
        .catch(() => {})
    }
    return started
  })
}
