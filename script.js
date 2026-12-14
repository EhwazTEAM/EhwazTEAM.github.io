let items = []
const tagIndex = document.getElementById('tagIndex')
const itemContainer = document.getElementById('item-container')

const urlParams = new URLSearchParams(window.location.search)
let currentTag = urlParams.get('tag') || 'all'

function setTag(tag, updateHistory = true) {
  currentTag = tag

  if (updateHistory) {
    const newUrl = tag === 'all' 
      ? window.location.pathname 
      : `?tag=${encodeURIComponent(tag)}`
    window.history.pushState({ tag }, '', newUrl)
  }

  renderIndex()
  renderItems()
}

window.addEventListener('popstate', () => {
  const params = new URLSearchParams(window.location.search)
  const tagFromUrl = params.get('tag') || 'all'
  setTag(tagFromUrl, false)
})

document.querySelectorAll('.category-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault()
    const tag = link.dataset.tag
    setTag(tag)
    itemContainer.scrollIntoView({ behavior: 'smooth' })
  })
})

fetch('images.json')
  .then(response => response.json())
  .then(data => {
    items = data
    renderIndex()
    renderItems()
  })

function renderIndex() {
  const tagCounts = { all: items.length }

  items.forEach(item => {
    item.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1
    })
  })

  tagIndex.innerHTML = ''
  Object.entries(tagCounts).forEach(([tag, count]) => {
    const link = document.createElement('a')
    link.href = tag === 'all' ? window.location.pathname : `?tag=${encodeURIComponent(tag)}`
    link.textContent = `${tag} (${count})`
    
    if (tag === currentTag) {
      link.className = 'active'
    }
    
    link.onclick = (e) => {
      e.preventDefault()
      setTag(tag)
    }
    tagIndex.appendChild(link)
  })
}

function renderItems() {
  itemContainer.innerHTML = ''

  const filteredItems = currentTag === 'all' 
    ? items 
    : items.filter(item => item.tags.includes(currentTag))

  filteredItems.forEach(item => {
    const card = document.createElement('a')
    card.className = 'imageLink'
    
    const itemIndex = items.indexOf(item)
    card.href = `item.html?id=${itemIndex}`

    card.style.setProperty('--img', `url('${item.thumbnail}')`)
    card.style.setProperty('--label', `"${item.title}"`)

    itemContainer.appendChild(card)
  })
}
