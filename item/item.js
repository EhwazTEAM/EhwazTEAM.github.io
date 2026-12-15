const params = new URLSearchParams(window.location.search)
const itemId = params.get('id')

fetch('/images.json')
  .then(response => response.json())
  .then(data => {
    const item = data[itemId]

    if (!item) {
      document.getElementById('item-title').textContent = 'Item not found'
      return
    }

    document.title = item.title
    document.getElementById('item-title').textContent = item.title

    document.getElementById('item-date').textContent = item.date

    const descEl = document.getElementById('item-description')
    const rawDesc = item.description || ''
    descEl.innerHTML = typeof marked !== 'undefined' ? marked.parse(rawDesc) : rawDesc

    descEl.querySelectorAll('img').forEach(img => {
      const src = img.getAttribute('src')
      if (src && !src.startsWith('/') && !src.startsWith('http')) {
        img.setAttribute('src', '/' + src)
      }
    })

    const imagesContainer = document.getElementById('item-images')
    if (Array.isArray(item.images)) {
      item.images.forEach(imgSrc => {
        const img = document.createElement('img')
        img.src = imgSrc
        img.alt = item.title
        imagesContainer.appendChild(img)
      })
    }
  })
  .catch(err => {
    document.getElementById('item-title').textContent = 'Error loading item'
    console.error(err)
  })
