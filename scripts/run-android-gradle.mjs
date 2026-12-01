import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const androidDir = path.join(projectRoot, 'android')
const wrapper = path.join(androidDir, process.platform === 'win32' ? 'gradlew.bat' : 'gradlew')
const args = process.argv.slice(2)

if (args.length === 0) {
  console.error('Usage: node scripts/run-android-gradle.mjs <gradle arguments...>')
  process.exit(2)
}

const result = spawnSync(wrapper, args, {
  cwd: androidDir,
  env: process.env,
  shell: process.platform === 'win32',
  stdio: 'inherit',
})

if (result.error) {
  console.error(`Failed to run Android Gradle wrapper: ${result.error.message}`)
  process.exit(1)
}

process.exit(result.status ?? 1)
