(function () {
  const company = window.TRUCK_COMPANY
  const page = document.body.dataset.page || 'home'

  const notice = document.getElementById('sample-notice')
  if (notice) notice.textContent = company.sampleNotice

  document.querySelectorAll('[data-company]').forEach((node) => {
    const key = node.getAttribute('data-company')
    if (key && company[key]) node.textContent = company[key]
  })

  document.querySelectorAll('[data-email-link]').forEach((node) => {
    node.setAttribute('href', `mailto:${company.email}`)
    if (!node.textContent.trim()) node.textContent = company.email
  })

  const header = document.getElementById('site-header')
  if (header) {
    header.innerHTML = `
      <div class="wrap header-inner">
        <a class="brand" href="./index.html">
          <img src="./favicon.svg" alt="" width="40" height="40" />
          <span>${company.name}</span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
        <nav class="nav" id="site-nav" aria-label="Primary">
          <a href="./index.html" ${page === 'home' ? 'aria-current="page"' : ''}>Home</a>
          <a href="./services.html" ${page === 'services' ? 'aria-current="page"' : ''}>Services</a>
          <a href="./fleet.html" ${page === 'fleet' ? 'aria-current="page"' : ''}>Fleet</a>
          <a href="./about.html" ${page === 'about' ? 'aria-current="page"' : ''}>About</a>
          <a href="./quote.html" ${page === 'quote' ? 'aria-current="page"' : ''}>Quote</a>
        </nav>
        <a class="btn btn-amber header-cta" href="./quote.html">Request a quote</a>
      </div>
    `

    const toggle = header.querySelector('.menu-toggle')
    const nav = header.querySelector('.nav')
    toggle?.addEventListener('click', () => {
      const open = nav.classList.toggle('open')
      toggle.setAttribute('aria-expanded', String(open))
    })
  }

  const footer = document.getElementById('site-footer')
  if (footer) {
    footer.innerHTML = `
      <div class="wrap footer-grid">
        <div>
          <strong>${company.name}</strong>
          <p>${company.tagline}</p>
        </div>
        <div>
          <p><a data-email-link href="mailto:${company.email}">${company.email}</a></p>
          <p>${company.phoneLabel}</p>
          <p>${company.serviceArea}</p>
        </div>
      </div>
    `
  }
})()
