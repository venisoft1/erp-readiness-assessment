// ERP Readiness Assessment v1.1 — scoring logic and form. MIT licence.
// Content lives in assessment.json, loaded with fetch(), so the page must be served over http(s).

function questionText(q) {
  return typeof q === 'string' ? q : q.text
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false
}

// Visual level for a domain score bar (presentation only — the number stays the data).
// Uses the same thresholds as the overall bands; adds no new category.
function levelClass(s) {
  if (s >= 85) return 'high'
  if (s >= 70) return 'mid'
  if (s >= 40) return 'warn'
  return 'low'
}

function score(assessment, answers) {
  const domains = assessment.domains.map((d) => {
    const sum = d.questions.reduce((s, _, i) => s + (answers[`${d.id}-${i}`] ?? 0), 0)
    return { ...d, score: Math.round((sum / (d.questions.length * 3)) * 100) }
  })
  const overall = Math.round(domains.reduce((s, d) => s + d.score, 0) / domains.length)
  const band = assessment.bands.find((b) => overall >= b.min)

  const criticalGaps = []
  assessment.domains.forEach((d) => {
    d.questions.forEach((q, i) => {
      if (q && q.critical && (answers[`${d.id}-${i}`] ?? 0) <= 1) {
        criticalGaps.push({ domain: d.name, text: questionText(q), value: answers[`${d.id}-${i}`] ?? 0 })
      }
    })
  })
  return { domains, overall, band, criticalGaps }
}

// A plain-text summary the user can copy (nothing is sent or stored). Shaped to match the
// Campus Prompt Pack's Prompt A inputs (per-domain scores + statements marked low).
function resultText(assessment, r, org, date, answers) {
  const short = (name) => name.split(' ')[0]
  const scores = r.domains.map((d) => `${short(d.name)} ${d.score}`).join(', ')
  const lowest = r.domains.reduce((a, b) => (b.score < a.score ? b : a))
  const low = []
  assessment.domains.forEach((d) => {
    d.questions.forEach((q, i) => {
      if ((answers[`${d.id}-${i}`] ?? 0) <= 1) low.push(`- ${short(d.name)}: ${questionText(q)}`)
    })
  })
  const priority = r.domains.filter((d) => d.score < 70).sort((a, b) => a.score - b.score)
  const out = ['ERP Readiness Assessment — result']
  const head = [org, date].filter(Boolean).join(' · ')
  if (head) out.push(head)
  out.push('', `Overall readiness: ${r.overall} / 100 — ${r.band.name}`, `Weakest domain: ${lowest.name} (${lowest.score})`)
  out.push('', `Domain scores (0-100): ${scores}.`)
  out.push('', 'Statements I marked low (0-1):', low.length ? low.join('\n') : '- none noted')
  if (r.criticalGaps.length) {
    out.push('', 'Critical foundations not yet in place:', r.criticalGaps.map((g) => `- ${g.domain}: ${g.text}`).join('\n'))
  }
  if (priority.length) {
    out.push('', 'Where to start (lowest domains first):', priority.map((d, i) => `${i + 1}) ${d.name} (${d.score}): ${d.recommendation}`).join('\n'))
  }
  out.push('', '— From the open ERP Readiness Assessment (DRM Success Framework v1.0). A planning tool; bands are not benchmarked. Nothing was sent or stored.')
  return out.join('\n')
}

function showResults(assessment, answers, results) {
  const r = score(assessment, answers)

  const org = (document.getElementById('org') || {}).value || ''
  const date = (document.getElementById('date') || {}).value || ''

  results.innerHTML = ''
  document.body.classList.add('results-shown')

  const title = document.createElement('h2')
  title.id = 'rtitle'
  title.tabIndex = -1
  title.textContent = 'Your results'
  results.appendChild(title)

  const head = document.createElement('div')
  head.className = 'rhead'
  const h = document.createElement('p')
  h.className = 'rmeta'
  h.textContent = [org ? org : 'ERP Readiness Assessment', date].filter(Boolean).join(' · ')
  head.appendChild(h)
  results.appendChild(head)

  const summary = document.createElement('div')
  summary.innerHTML =
    `<p class="score-label">Overall readiness</p><div class="score">${r.overall}<small> / 100</small></div>` +
    `<h3>${r.band.name}</h3><p>${r.band.text}</p>`
  results.appendChild(summary)

  const lowest = r.domains.reduce((a, b) => (b.score < a.score ? b : a))
  if (assessment.floorNote) {
    const floor = document.createElement('div')
    floor.className = 'note'
    floor.innerHTML = `<p><strong>Weakest domain:</strong> ${lowest.name} — ${lowest.score}. ${assessment.floorNote}</p>`
    results.appendChild(floor)
  }

  if (r.criticalGaps.length) {
    const cg = document.createElement('div')
    cg.className = 'critgap'
    cg.innerHTML =
      `<h3>Critical foundations not yet in place (${r.criticalGaps.length})</h3>` +
      '<p>Address these first — a strong overall score can hide a single weak foundation.</p><ul>' +
      r.criticalGaps.map((g) => `<li><strong>${g.domain}:</strong> ${g.text}</li>`).join('') +
      '</ul>'
    results.appendChild(cg)
  }

  const table = document.createElement('table')
  table.innerHTML =
    '<caption>Readiness by domain</caption>' +
    '<thead><tr><th scope="col">Domain</th><th scope="col">Score</th><th scope="col">First action</th></tr></thead><tbody>' +
    r.domains
      .map(
        (d) =>
          `<tr><th scope="row">${d.name}</th><td><span class="bar ${levelClass(d.score)}" aria-hidden="true"><span style="width:${d.score}%"></span></span> ${d.score}</td><td>${d.recommendation}</td></tr>`,
      )
      .join('') +
    '</tbody>'
  const tableWrap = document.createElement('div')
  tableWrap.className = 'tablewrap'
  tableWrap.tabIndex = 0
  tableWrap.setAttribute('role', 'region')
  tableWrap.setAttribute('aria-label', 'Readiness by domain (scrollable)')
  tableWrap.appendChild(table)
  results.appendChild(tableWrap)

  const priority = r.domains.filter((d) => d.score < 70).sort((a, b) => a.score - b.score)
  if (priority.length) {
    const pr = document.createElement('div')
    pr.className = 'priority'
    pr.innerHTML =
      '<h3>Where to start</h3><ol>' +
      priority.map((d) => `<li><strong>${d.name} (${d.score}):</strong> ${d.recommendation}</li>`).join('') +
      '</ol>'
    results.appendChild(pr)
  }

  if (assessment.methodology || assessment.limitations) {
    const note = document.createElement('div')
    note.className = 'note'
    note.innerHTML =
      (assessment.methodology ? `<p><strong>Method:</strong> ${assessment.methodology}</p>` : '') +
      (assessment.limitations ? `<p>${assessment.limitations}</p>` : '')
    results.appendChild(note)
  }

  // Actions: copy a plain-text summary (user-initiated, nothing sent) or print / save as PDF.
  const actions = document.createElement('p')
  actions.className = 'ractions'
  const copyBtn = document.createElement('button')
  copyBtn.type = 'button'
  copyBtn.className = 'btn-secondary'
  copyBtn.textContent = 'Copy results as text'
  const printBtn = document.createElement('button')
  printBtn.type = 'button'
  printBtn.textContent = 'Print or save as PDF'
  printBtn.addEventListener('click', () => window.print())
  const msg = document.createElement('span')
  msg.className = 'copymsg'
  msg.setAttribute('role', 'status')
  actions.appendChild(copyBtn)
  actions.appendChild(document.createTextNode(' '))
  actions.appendChild(printBtn)
  actions.appendChild(document.createTextNode(' '))
  actions.appendChild(msg)
  results.appendChild(actions)

  copyBtn.addEventListener('click', async () => {
    const text = resultText(assessment, r, org, date, answers)
    try {
      await navigator.clipboard.writeText(text)
      msg.textContent = 'Copied to clipboard.'
    } catch (e) {
      let box = document.getElementById('copybox')
      if (!box) {
        box = document.createElement('textarea')
        box.id = 'copybox'
        box.setAttribute('aria-label', 'Results text — select all and copy')
        box.readOnly = true
        results.appendChild(box)
      }
      box.value = text
      box.focus()
      box.select()
      msg.textContent = 'Copy not available here — the text is selected below; press Ctrl/Cmd+C.'
    }
  })

  results.hidden = false
  title.focus()
  results.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

function render(assessment) {
  const form = document.getElementById('form')
  const go = document.getElementById('go')
  const left = document.getElementById('left')
  const results = document.getElementById('results')
  const progFill = document.querySelector('#prog > span')
  const answers = {}
  const keys = []
  assessment.domains.forEach((d) => d.questions.forEach((_, i) => keys.push(`${d.id}-${i}`)))
  const total = keys.length

  // Optional organization / date header (used only in the printed summary).
  const meta = document.createElement('div')
  meta.className = 'meta'
  meta.innerHTML =
    '<label>Organization <input id="org" type="text" maxlength="120" autocomplete="off"></label>' +
    '<label>Date <input id="date" type="date"></label>'
  form.appendChild(meta)

  // Explain what a "critical" statement means, in the page rather than only in a tooltip.
  if (assessment.criticalNote) {
    const note = document.createElement('p')
    note.className = 'formnote'
    note.textContent = assessment.criticalNote
    form.appendChild(note)
  }

  // Quick navigation to each domain (helps on a long, 31-statement form).
  const nav = document.createElement('nav')
  nav.className = 'domnav'
  nav.setAttribute('aria-label', 'Domains')
  nav.innerHTML =
    '<p>Jump to a domain</p><ul>' +
    assessment.domains.map((d) => `<li><a href="#dom-${d.id}">${d.name}</a></li>`).join('') +
    '</ul>'
  form.appendChild(nav)

  for (const d of assessment.domains) {
    const box = document.createElement('section')
    box.className = 'domain'
    box.id = `dom-${d.id}`
    box.setAttribute('aria-labelledby', `domh-${d.id}`)
    box.innerHTML =
      `<h2 id="domh-${d.id}">${d.name}</h2>` +
      `<p class="desc">${d.description} <span class="dcount" id="dc-${d.id}">0 / ${d.questions.length} answered</span></p>`
    d.questions.forEach((q, i) => {
      const key = `${d.id}-${i}`
      const fs = document.createElement('fieldset')
      const crit = q && q.critical ? ' <span class="crit">critical</span>' : ''
      const help = q && (q.why || q.evidence)
        ? `<details class="help"><summary>Why this matters</summary>${
            q.why ? `<p><strong>Why:</strong> ${q.why}</p>` : ''
          }${q.evidence ? `<p><strong>Looks like:</strong> ${q.evidence}</p>` : ''}</details>`
        : ''
      fs.innerHTML =
        `<legend>${questionText(q)}${crit}</legend>` +
        `<div class="opts">${assessment.scale
          .map((o) => `<label><input type="radio" name="${key}" value="${o.value}"> ${o.label}</label>`)
          .join('')}</div>` +
        help
      fs.addEventListener('change', (e) => {
        if (e.target.name !== key) return
        answers[key] = Number(e.target.value)
        const n = Object.keys(answers).length
        left.textContent = n < total ? `${total - n} statements remaining` : 'All statements answered — select “Show results”.'
        if (progFill) progFill.style.width = `${Math.round((n / total) * 100)}%`
        // Update this domain's answered count.
        const answered = d.questions.reduce((c, _, j) => c + ((`${d.id}-${j}` in answers) ? 1 : 0), 0)
        const dc = document.getElementById(`dc-${d.id}`)
        if (dc) dc.textContent = `${answered} / ${d.questions.length} answered`
        document.body.classList.remove('results-shown')
        results.hidden = true
      })
      box.appendChild(fs)
    })
    form.appendChild(box)
  }
  left.textContent = `${total} statements remaining`

  go.addEventListener('click', () => {
    const missing = keys.find((k) => !(k in answers))
    if (missing) {
      const n = Object.keys(answers).length
      left.textContent = `${total - n} statements still need an answer — moved to the next one.`
      const input = form.querySelector(`input[name="${missing}"]`)
      if (input) {
        const fsEl = input.closest('fieldset')
        if (fsEl) fsEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })
        input.focus()
      }
      return
    }
    showResults(assessment, answers, results)
  })
}

fetch('assessment.json')
  .then((r) => r.json())
  .catch(() => null)
  .then((a) => {
    if (!a) {
      document.getElementById('form').innerHTML =
        '<p>Open this page through a web server (for example <code>python -m http.server</code>) or via GitHub Pages so it can load assessment.json.</p>'
      return
    }
    if (a.intro) {
      const el = document.getElementById('intro')
      if (el) el.textContent = a.intro
    }
    render(a)
  })

if (typeof module !== 'undefined') module.exports = { score, questionText }
