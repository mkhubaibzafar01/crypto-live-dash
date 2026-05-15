const gridContainer = document.getElementById('cryptoGrid')
const searchInput   = document.getElementById('searchInput')
const loader        = document.getElementById('loader')
const errorMsg      = document.getElementById('errorMessage')
const updateSpan    = document.getElementById('lastUpdated')

let coinsData = []

let searchTimer = null
let autoRefreshInterval = null

async function fetchCoins() {
    
    loader.classList.remove('hidden')
    try {
       
         const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1')
          coinsData = await response.json();
          console.log("Data Received:", coinsData);
           renderCards(coinsData)
    } catch (error){
         
    } finally 
     { loader.classList.add('hidden'); }
}
fetchCoins();

function renderCards(Data) {
    gridContainer.innerHTML = ""
   Data.forEach (coin => {
        const cardHTML = `
        <div class="card">
                <h3>${coin.name}</h3>
                <p>Price: $${coin.current_price}</p>
                <p>Change: ${coin.price_change_percentage_24h}%</p>
            </div>
        `;

        gridContainer.innerHTML += cardHTML;
        
   } )
}

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    
    
    const filtered = coinsData.filter(coin => 
        coin.name.toLowerCase().includes(term)
    );
    
    
    renderCards(filtered);
});

setInterval(fetchCoins, 10000);