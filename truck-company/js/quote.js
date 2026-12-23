(function () {
  const form = document.getElementById('quote-form')
  const errorBox = document.getElementById('form-error')
  const successBox = document.getElementById('form-success')
  if (!form) return

  function showMessage(box) {
    box.hidden = false
    box.focus()
    box.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    errorBox.hidden = true
    successBox.hidden = true

    const data = new FormData(form)
    const required = ['name', 'email', 'pickup', 'delivery', 'freight']
    const missing = required.filter((key) => !String(data.get(key) || '').trim())
    const email = String(data.get('email') || '')

    if (missing.length) {
      errorBox.textContent = 'Please fill in your name, email, pickup, delivery, and freight type.'
      showMessage(errorBox)
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = 'Enter a valid email address so dispatch can reply.'
      showMessage(errorBox)
      return
    }

    const company = window.TRUCK_COMPANY
    const lines = [
      `Quote request for ${company.name}`,
      `Name: ${data.get('name')}`,
      `Company: ${data.get('company') || '—'}`,
      `Email: ${email}`,
      `Phone: ${data.get('phone') || '—'}`,
      `Pickup: ${data.get('pickup')}`,
      `Delivery: ${data.get('delivery')}`,
      `Freight: ${data.get('freight')}`,
      `Weight: ${data.get('weight') || '—'}`,
      `Ready date: ${data.get('ready') || '—'}`,
      `Notes: ${data.get('notes') || '—'}`,
    ]

    successBox.innerHTML = `
      Request ready. This site does not store quote details on a server.
      <a href="mailto:${company.email}?subject=${encodeURIComponent('Freight quote request')}&body=${encodeURIComponent(lines.join('\n'))}">
        Email this quote to dispatch
      </a>
    `
    form.reset()
    showMessage(successBox)
  })
})()
