import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const root = process.cwd()
const errors = []
const noteError = (message) => errors.push(message)
const read = (...parts) => readFileSync(join(root, ...parts), 'utf8')
const directories = (path) => readdirSync(join(root, path), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)

const packageJson = JSON.parse(read('package.json'))
const requiredScripts = ['check:kiro', 'typecheck', 'lint', 'test', 'test:e2e', 'build']
for (const script of requiredScripts) {
  if (typeof packageJson.scripts?.[script] !== 'string') noteError(`package.json is missing script: ${script}`)
}

const hookPath = join('.kiro', 'hooks', 'quality-checks.json')
let hookCount = 0
try {
  const hookConfig = JSON.parse(read(hookPath))
  const validTriggers = new Set(['SessionStart', 'Stop', 'UserPromptSubmit', 'PreTaskExec', 'PostTaskExec', 'PreToolUse', 'PermissionRequest', 'PostToolUse', 'PostFileCreate', 'PostFileSave', 'PostFileDelete', 'PreCompact', 'PostCompact'])
  if (hookConfig.version !== 'v1') noteError(`${hookPath} must use version v1`)
  if (!Array.isArray(hookConfig.hooks) || hookConfig.hooks.length === 0) noteError(`${hookPath} must contain hooks`)
  const names = new Set()
  for (const hook of hookConfig.hooks ?? []) {
    hookCount += 1
    if (typeof hook.name !== 'string' || hook.name.length === 0) noteError('Every hook needs a name')
    if (names.has(hook.name)) noteError(`Duplicate hook name: ${hook.name}`)
    names.add(hook.name)
    if (!validTriggers.has(hook.trigger)) noteError(`Unsupported hook trigger: ${hook.trigger}`)
    if (hook.action?.type !== 'command' || typeof hook.action.command !== 'string') noteError(`Hook ${hook.name} must define a command action`)
    const scriptMatch = hook.action?.command?.match(/npm run ([\w:-]+)/)
    if (scriptMatch && typeof packageJson.scripts?.[scriptMatch[1]] !== 'string') noteError(`Hook ${hook.name} references missing npm script ${scriptMatch[1]}`)
    if (hook.enabled !== true) noteError(`Hook ${hook.name} must explicitly be enabled`)
  }
} catch (error) {
  noteError(`${hookPath} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`)
}

const specRoot = join('.kiro', 'specs')
const specNames = directories(specRoot)
for (const specName of specNames) {
  for (const artifact of ['requirements.md', 'design.md', 'tasks.md']) {
    const relativePath = join(specRoot, specName, artifact)
    if (!existsSync(join(root, relativePath))) noteError(`Spec ${specName} is missing ${artifact}`)
  }
}

const primarySpec = join(specRoot, 'mvp-local-dance-coach')
const requirements = read(primarySpec, 'requirements.md')
const design = read(primarySpec, 'design.md')
const tasks = read(primarySpec, 'tasks.md')
const requirementIds = [...requirements.matchAll(/\*\*(MVP-REQ-\d+\.\d+)\*\*/g)].map((match) => match[1])
if (requirementIds.length === 0) noteError('Primary MVP spec has no acceptance-criterion IDs')
if (new Set(requirementIds).size !== requirementIds.length) noteError('Primary MVP spec contains duplicate acceptance-criterion IDs')
for (const id of requirementIds) {
  if (!design.includes(id)) noteError(`Primary design does not trace ${id}`)
  if (!tasks.includes(id)) noteError(`Primary tasks do not trace ${id}`)
}
if (!tasks.includes('- [x]') || !tasks.includes('- [ ]')) noteError('Primary tasks must distinguish completed and pending work')

const steeringRoot = join('.kiro', 'steering')
const steeringFiles = readdirSync(join(root, steeringRoot)).filter((name) => name.endsWith('.md'))
for (const file of steeringFiles) {
  const content = read(steeringRoot, file)
  if (!content.startsWith('---\n')) noteError(`Steering ${file} must start with YAML front matter`)
  const frontMatterEnd = content.indexOf('\n---\n', 4)
  if (frontMatterEnd < 0) {
    noteError(`Steering ${file} has unterminated front matter`)
    continue
  }
  const frontMatter = content.slice(4, frontMatterEnd)
  const inclusion = frontMatter.match(/^inclusion:\s*(\S+)$/m)?.[1]
  if (!['always', 'auto', 'manual', 'fileMatch'].includes(inclusion ?? '')) noteError(`Steering ${file} has invalid inclusion mode`)
  if (inclusion === 'auto' && (!/^name:\s*\S+/m.test(frontMatter) || !/^description:\s*\S+/m.test(frontMatter))) noteError(`Auto steering ${file} needs name and description`)
  if (inclusion === 'fileMatch' && !/^fileMatchPattern:/m.test(frontMatter)) noteError(`File-match steering ${file} needs fileMatchPattern`)
}

const skillsRoot = join('.kiro', 'skills')
const skillNames = directories(skillsRoot)
for (const skillName of skillNames) {
  const skillPath = join(skillsRoot, skillName, 'SKILL.md')
  if (!existsSync(join(root, skillPath))) {
    noteError(`Skill ${skillName} is missing SKILL.md`)
    continue
  }
  const content = read(skillPath)
  if (!content.startsWith('---\n')) noteError(`Skill ${skillName} must start with YAML front matter`)
  const declaredName = content.match(/^name:\s*([^\r\n]+)$/m)?.[1].trim()
  const description = content.match(/^description:\s*([^\r\n]+)$/m)?.[1].trim()
  if (declaredName !== basename(skillName)) noteError(`Skill folder ${skillName} does not match declared name ${declaredName ?? '(missing)'}`)
  if (!description || description.length > 1024) noteError(`Skill ${skillName} needs a description no longer than 1024 characters`)
}

if (errors.length > 0) {
  console.error(`Kiro validation failed with ${errors.length} error(s):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exitCode = 1
} else {
  console.log(`Kiro validation passed: ${specNames.length} specs, ${steeringFiles.length} steering files, ${hookCount} hooks, ${skillNames.length} skills, ${requirementIds.length} traced MVP criteria.`)
}
