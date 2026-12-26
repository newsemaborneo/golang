import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { execFile } from 'node:child_process'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

function localGoRunnerPlugin(): Plugin {
  return {
    name: 'local-go-runner',
    configureServer(server) {
      server.middlewares.use('/api/run-go', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }

        let body = ''
        req.on('data', (chunk) => {
          body += chunk
        })
        req.on('end', async () => {
          let dir = ''
          try {
            const { code } = JSON.parse(body || '{}')
            dir = await mkdtemp(join(tmpdir(), 'gopherquest-'))
            const filePath = join(dir, 'main.go')
            await writeFile(filePath, code ?? '', 'utf8')

            execFile('go', ['run', filePath], { timeout: 5000 }, (err, stdout, stderr) => {
              res.setHeader('Content-Type', 'application/json')
              if (err) {
                res.end(JSON.stringify({ success: false, output: stdout || '', error: stderr || err.message }))
              } else {
                res.end(JSON.stringify({ success: true, output: stdout || '(Program selesai tanpa output)' }))
              }
              rm(dir, { recursive: true, force: true }).catch(() => {})
            })
          } catch (e: unknown) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: false, output: '', error: e instanceof Error ? e.message : 'Server error' }))
            if (dir) rm(dir, { recursive: true, force: true }).catch(() => {})
          }
        })
      })

      server.middlewares.use('/api/review-go', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }

        let body = ''
        req.on('data', (chunk) => {
          body += chunk
        })
        req.on('end', async () => {
          try {
            const { code, prompt, output, error, apiKey } = JSON.parse(body || '{}')
            const key = apiKey || process.env.GROQ_API_KEY
            if (!key) {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ usedAi: false, passed: false, feedback: 'GROQ_API_KEY belum diatur.' }))
              return
            }

            const reviewPrompt = `Kamu adalah mentor bahasa pemrograman Go yang ramah dan jelas.
Tugas/Misi: ${prompt}

Kode user:
\`\`\`go
${code}
\`\`\`

Output program: ${output || '(kosong)'}
Error kompilasi/runtime: ${error || '(tidak ada)'}

Periksa apakah kode user sudah memenuhi misi dengan benar (termasuk logikanya, bukan hanya sintaks).
Jawab HANYA dalam format JSON valid tanpa markdown fence:
{"passed": true/false, "feedback": "penjelasan singkat dalam bahasa Indonesia (maksimal 3 kalimat)"}`

            const aiRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${key}`,
              },
              body: JSON.stringify({
                model: 'openai/gpt-oss-120b',
                messages: [{ role: 'user', content: reviewPrompt }],
                temperature: 0.2,
              }),
            })

            if (!aiRes.ok) {
              throw new Error(`Groq HTTP ${aiRes.status}`)
            }

            const aiData = await aiRes.json()
            const rawText = aiData?.choices?.[0]?.message?.content || '{}'
            const cleaned = rawText.replace(/<think>[\s\S]*?<\/think>/g, '').replace(/```json|```/g, '').trim()
            const parsed = JSON.parse(cleaned)

            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({
              usedAi: true,
              passed: Boolean(parsed.passed),
              feedback: parsed.feedback || 'Kode sudah diperiksa oleh AI.',
            }))
          } catch (e: unknown) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({
              usedAi: false,
              passed: false,
              feedback: e instanceof Error ? e.message : 'Gagal menghubungi AI',
            }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localGoRunnerPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'GopherQuest — Belajar Golang Interaktif',
        short_name: 'GopherQuest',
        description: 'Aplikasi PWA belajar bahasa pemrograman Go dari dasar sampai REST API dengan mekanisme game dan simulasi interaktif.',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        icons: [
          {
            src: '/gopher-icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})
