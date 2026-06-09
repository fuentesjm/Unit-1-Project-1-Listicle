const renderGames = async () => {
    
    const response = await fetch('/games')
    const data = await response.json()

    const mainContent = document.getElementById('main-content')

    if (data) {

        data.map(game => {
            const article = document.createElement('article')

            const figure = document.createElement('figure')
            const img = document.createElement('img')
            img.src = game.image
            img.alt = game.name
            figure.appendChild(img)

            const name = document.createElement('h3')
            name.textContent = game.name

            const genre = document.createElement('p')
            genre.textContent = 'Genre: ' + game.genre

            const mode = document.createElement('p')
            mode.textContent = 'Mode: ' + game.mode

            const link = document.createElement('a')
            link.textContent = 'Read More >'
            link.setAttribute('role', 'button')
            link.href = `http://localhost:3001/games/${game.id}`

            article.appendChild(figure)
            article.appendChild(name)
            article.appendChild(genre)
            article.appendChild(mode)
            article.appendChild(link)
            mainContent.appendChild(article)
        })
    }
    else {
        const message = document.createElement('h2')
        message.textContent = 'No Games Available 😞'
        mainContent.appendChild(message)
    }
}

renderGames()


const renderGame = async () => {
    const requestedID = parseInt(window.location.href.split('/').pop())
    const response = await fetch('/games')
    const data = await response.json()
    const gameContent = document.getElementById('game-content')
    let game
    if (!game) {
        game = data.find(game => game.id === requestedID)
    }

    if (game) {
        document.getElementById('image').src = game.image
        document.getElementById('name').textContent = game.name
        document.getElementById('genre').textContent = 'Genre: ' + game.genre
        document.getElementById('mode').textContent = 'Mode: ' + game.mode
        document.getElementById('description').textContent = game.description
        document.title = `Top PSP Games - ${game.name}`
    }
    else {
        const message = document.createElement('h2')
        message.textContent = 'No Games Available 😞'
        gameContent.appendChild(message)
    }
}


renderGame()