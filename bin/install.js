#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const os = require('os')

const SKILL_NAME = 'zhangwan-ui'

// 支持的 skill 安装目录（按优先级顺序检测）
function getInstallDir() {
  const home = os.homedir()

  // Claude Code skills 目录（最高优先级）
  if (fs.existsSync(path.join(home, '.claude'))) {
    return path.join(home, '.claude', 'skills', SKILL_NAME)
  }

  // Cursor skills 目录
  if (fs.existsSync(path.join(home, '.cursor'))) {
    return path.join(home, '.cursor', 'skills-cursor', SKILL_NAME)
  }

  // Codex / 通用 agents skills 目录
  if (fs.existsSync(path.join(home, '.codex'))) {
    return path.join(home, '.codex', 'skills', SKILL_NAME)
  }

  // 兜底：放到 ~/.claude/skills/（强制创建）
  return path.join(home, '.claude', 'skills', SKILL_NAME)
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

function main() {
  const pkgRoot = path.join(__dirname, '..')
  const installDir = getInstallDir()

  console.log(`\n📦 正在安装 ${SKILL_NAME} Skill...`)
  console.log(`   安装目录: ${installDir}\n`)

  // 创建目标目录
  fs.mkdirSync(installDir, { recursive: true })

  // 复制 SKILL.md
  const skillMdSrc = path.join(pkgRoot, 'SKILL.md')
  if (fs.existsSync(skillMdSrc)) {
    fs.copyFileSync(skillMdSrc, path.join(installDir, 'SKILL.md'))
    console.log('   ✅ SKILL.md')
  }

  // 复制 assets/ 目录
  const assetsSrc = path.join(pkgRoot, 'assets')
  if (fs.existsSync(assetsSrc)) {
    copyDir(assetsSrc, path.join(installDir, 'assets'))
    console.log('   ✅ assets/')
  }

  console.log(`\n🎉 安装成功！`)
  console.log(`   Skill 已就绪：${installDir}`)
  console.log(`   在 Claude Code 中输入 @${SKILL_NAME} 即可使用。\n`)
}

main()
