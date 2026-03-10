export function getStockData(){
    return {
        name: "QtechAI",
        symbol: "QTA",
        price: ( Math.random()*3 ).toFixed(2),    //random number between 0 & 3 to two decimal places
        time: new Date().toLocaleTimeString(),    //timestamp hh/mm/ss
    }
}