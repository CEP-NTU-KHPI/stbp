// A normal link to a standalone SVG remains available without JavaScript.
(() => {
  const launch = document.querySelector('.qr-launch')
  if (!launch || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return
  const en = document.documentElement.lang === 'en'
  const label = (uk, english) => en ? english : uk
  const canonical = document.querySelector('link[rel="canonical"]').href
  const original = launch.href
  const home = document.body.classList.contains('landing')
  const library = document.body.classList.contains('catalogue')
  const guide = document.body.classList.contains('guide')
  const official = 'https://web.kpi.kharkov.ua/cep/'
  const create = (parent, tag, cls, text) => {
    const node = document.createElement(tag)
    node.className = cls
    if (text) node.textContent = text
    parent.appendChild(node)
    return node
  }
  const dialog = create(document.body, 'dialog', 'qr-dialog')
  dialog.id = 'qr-window'
  dialog.setAttribute('aria-labelledby','qr-title')
  dialog.setAttribute('aria-describedby','qr-explanation')
  launch.setAttribute('aria-haspopup','dialog')
  launch.setAttribute('aria-controls',dialog.id)
  const box = create(dialog,'div','qr-panel')
  const close = create(box, 'button', 'qr-close', '×')
  close.type = 'button'
  close.setAttribute('aria-label',label('Закрити', 'Close'))
  close.autofocus = true
  const title = create(box, 'h2', 'qr-title')
  const mobile = matchMedia('(max-width:600px), (max-height:510px)')
  let current
  title.id = 'qr-title'
  const select = home ? create(box, 'div', 'qr-select') : null
  const department = home && create(select, 'button', '', label('Сайт кафедри', 'Department website'))
  const f7 = home && create(select, 'button', '', label('Ця сторінка F7', 'This F7 page'))
  const explanation = create(box, 'p', 'qr-explanation')
  explanation.id = 'qr-explanation'
  const img = document.createElement('img')
  img.className = 'qr-image'
  img.width = img.height = 384
  const link = create(box, 'a', 'qr-address')
  const actions = create(box, 'div', 'qr-actions')
  const download = create(actions, 'a', 'lineLink', label('Зберегти QR-код (SVG)', 'Save QR code (SVG)'))
  const local = location.protocol === 'file:'
  const notice = create(box, 'p', 'qr-notice', label('Посилання запрацює після публікації сайту.', 'This link will work once the site is published.'))
  const hints = {
    department: label('сайт кафедри', 'the department website'),
    f7: label('цю сторінку про спеціальність F7', 'this F7 Computer Engineering page'),
    library: label('бібліотеку кафедри', 'the department library'),
    guide: label('зміст посібника', 'the guide’s table of contents'),
    topic: label('цю тему', 'this topic'),
    page: label('цю сторінку', 'this page')
  }
  const caption = create(link, 'strong', 'qr-link-label')
  const address = create(link, 'span', 'qr-url')
  link.setAttribute('aria-live','polite')
  function wording() {
    title.textContent = mobile.matches ? label('QR-код і посилання', 'QR code and link') : label('Відкрити на телефоні', 'Open on your phone')
    explanation.textContent = mobile.matches
      ? label('Перейдіть за посиланням або відскануйте код іншим пристроєм.', 'Open the link or scan the code with another device.')
      : label('Відскануйте QR-код камерою телефона, щоб відкрити ', 'Scan the QR code with your phone’s camera to open ') + hints[current] + '.'
  }
  mobile.addEventListener('change',() => { if (current) wording() })
  function show(which) {
    current = which
    wording()
    const primary = which === 'department'
    if (home) {
      department.setAttribute('aria-pressed',String(primary))
      f7.setAttribute('aria-pressed',String(!primary))
    }
    const url = primary ? official : canonical
    const svg = which === 'f7' ? new URL('f7-' + (en ? 'en' : 'uk') + '.svg', original).href : original
    img.alt = label('QR-код', 'QR code') + ' · ' + hints[which]
    img.src = svg
    if (!img.isConnected) box.insertBefore(img,link)
    download.href = svg
    download.download = svg.split('/').pop()
    caption.textContent = label('Відкрити посилання ↗', 'Open link ↗')
    address.textContent = url
    link.href = url
    notice.hidden = !local || primary
  }
  if (home) {
    department.onclick = () => show('department')
    f7.onclick = () => show('f7')
  }
  launch.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const backmatter = /\/(?:00|17)\.html$/.test(canonical)
    show(home ? 'department' : library ? 'library' : guide ? 'guide' : backmatter ? 'page' : 'topic')
    dialog.showModal()
  })
  close.onclick = () => dialog.close()
  dialog.addEventListener('click',event => { if (event.target === dialog) dialog.close() })
  dialog.addEventListener('close',() => launch.focus({preventScroll:true}))
})()
