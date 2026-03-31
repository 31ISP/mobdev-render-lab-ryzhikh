async function fetchData() {
    const data = await fetch('https://kitek.ktkv.dev/static/spotify.json')
    const json = await data.json()
    console.log(json)

    const tracksContainer = document.querySelector('#tracksContainer')
    const statsContainer = document.querySelector('#statsContainer')

    const totalms = json.reduce((k,item)=>k +item.track.duration_ms,0)
    statsContainer.innerHTML = 
    `<div class="stat">Треков: ${json.length}</div>
     <div class="stat">Длительность: ${formattotal(totalms)}</div>`
    const html = json
    .map(
        (item,index)=>`
        <li class="track-item">
    <div class="track-number">${index +1}</div>
    <div class="track-main">
        <img
            src="${item.track.album.images[0].url}"
            alt="${item.track.name}"
            class="album-art"
            loading="lazy"
        />
        <div class="track-info">
            <div class="track-name">${item.track.name}</div>
            <div class="track-artists">${item.track.artists.map((a) => a.name).join(',')}</div>
            <div class="track-album">${item.track.album.name}</div>
        </div>
    </div>
    <div class="track-meta">
        <div class="duration">${formatdata(item.track.duration_ms)}</div>
        <div class="popularity">${item.track.popularity}</div>
    </div>
</li>
`).join('')
tracksContainer.innerHTML = html
}
fetchData()
function formatdata (timer){
    const sec = Math.floor(timer / 1000)
    const min = Math.floor(sec / 60 )
    const hours = Math.floor(sec / 3600)
    const ressec = sec % 60
    return ` ${min}:${ressec}`
}
     
    function formattotal (timer){
    const sec = Math.floor(timer / 1000)
    const min = Math.floor(sec / 60 )
    const hours = Math.floor(sec / 3600)
    const ressec = sec % 60
    return `${hours} ч ${min} мин ${ressec} сек`
    }
