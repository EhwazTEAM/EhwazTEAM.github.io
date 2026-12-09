let images = []
let currentTag = 'all'

const tagIndex = document.getElementById('tagIndex')
fetch('images.json')
    .then(response => response.json())
    .then(data => {
        images = data
        renderIndex()
    })

function renderIndex() {
    const tagCounts = { all: images.length }
    images.forEach(img => {
        img.tags.forEach(tag => {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1
        })
    })

    tagIndex.innerHTML = ''
    Object.entries(tagCounts).forEach(([tag,count]) => {
        const link = document.createElement('a')
        link.href = `#${tag}`
        link.textContent = `${tag} (${count})`;
        if (tag === currentTag) {
            link.className = 'active'
        }
        link.onclick = () => {
            e.preventDefault()
            currentTag = tag
            renderIndex()
        }
        tagIndex.appendChild(link)
    })
}