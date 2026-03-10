/*
App requirements:
	- The app should display the info as in screenshot.
	- The triangle compares the current stock price to the previous. Green pointing up for increase,
	red pointing dawn for decrease, grey pointing right for	remains equal.
	-The price should update every 1.5 seconds.
*/

//Had to set up a localhost server from sublime text 3 ==> http://localhost:8080/Proyect/(...)

import {getStockData} from './fakeStockAPI.js'
const stockName = document.getElementById('name')
const stockSymbol = document.getElementById('symbol')
const stockPrice = document.getElementById('price')
const stockPriceIcon = document.getElementById('price-icon')
const stockTime = document.getElementById('time')
let oldStockPrice = 0

function renderStockTicker(newStockData){
	const {name, symbol, price, time} = newStockData

	stockName.innerText = `Name: ${name}`
	stockSymbol.innerText = `Symbol: ${symbol}`
	stockTime.innerText = `Time: ${time}`

	/* const numberInString = stockPrice.innerText.replace(/[^0-9.]/g, '') //Removes everything except numbers and the decimal point in a Stringa
	if(parseFloat(numberInString)){
		oldStockPrice = parseFloat(numberInString) //Turns String into number */

	stockPriceIcon.src = price > oldStockPrice ? 'img/green_up.png'
	: price < oldStockPrice ? 'img/red_down.png'
	: 'img/gray_right.png'
	
	/*} else{
		stockPriceIcon.src = 'img/green_up.png'
	}*/

	stockPrice.innerText = `Price: ${price}`
	oldStockPrice = price
}

setInterval(function() {
	const data = getStockData()
	renderStockTicker(data)
}, 1500)