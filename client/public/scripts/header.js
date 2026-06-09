const header = document.querySelector('header')

const nav = document.createElement('nav')

const leftSection = document.createElement('ul')

const logoItem = document.createElement('li')
const logo = document.createElement('img')
logo.src = '/public/logo.png'
logo.alt = 'Logo'
logo.style.height = '40px'
logoItem.appendChild(logo)
leftSection.appendChild(logoItem)

const titleItem = document.createElement('li')
const title = document.createElement('strong')
title.textContent = 'My Top PSP Classics Worth Playing'
titleItem.appendChild(title)
leftSection.appendChild(titleItem)

const rightSection = document.createElement('ul')

const homeItem = document.createElement('li')
const homeButton = document.createElement('a')
homeButton.href = 'http://localhost:5173'
homeButton.textContent = 'Home'
homeButton.setAttribute('role', 'button')
homeButton.className = 'outline'
homeItem.appendChild(homeButton)
rightSection.appendChild(homeItem)

nav.appendChild(leftSection)
nav.appendChild(rightSection)

header.appendChild(nav)