const grid = document.getElementById('crypto-grid');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');

let cryptoData = [
    { name: "Bitcoin", symbol: "btc", price: 65430.50, change: 2.34, icon: "₿" },
    { name: "Ethereum", symbol: "eth", price: 3450.20, change: -1.20, icon: "Ξ" },
    { name: "Solana", symbol: "sol", price: 145.80, change: 5.67, icon: "SOL" },
    { name: "Cardano", symbol: "ada", price: 0.45, change: -0.89, icon: "A" },
    { name: "Ripple", symbol: "xrp", price: 0.62, change: 1.15, icon: "✕" },
    { name: "Dogecoin", symbol: "doge", price: 0.15, change: 15.42, icon: "Ð" },
    { name: "Polkadot", symbol: "dot", price: 7.20, change: -3.50, icon: "P" },
    { name: "Avalanche", symbol: "avax", price: 35.60, change: 4.20, icon: "AV" }
];

function renderCards(data) {
    grid.innerHTML = '';
    data.forEach(coin => {
        const isUp = coin.change >= 0;
        const changeClass = isUp ? 'change-up arrow-up' : 'change-down arrow-down';
        
        const card = document.createElement('div');
        card.className = 'coin-card';
        card.innerHTML = `
            <div class="coin-header">
                <div class="coin-info">
                    <div class="coin-icon">${coin.icon}</div>
                    <div>
                        <div class="coin-name">${coin.name}</div>
                        <div class="coin-symbol">${coin.symbol}</div>
                    </div>
                </div>
            </div>
            <div class="coin-price">$${coin.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
            <div class="coin-change ${changeClass}">${Math.abs(coin.change).toFixed(2)}%</div>
        `;
        grid.appendChild(card);
    });
}

function filterData() {
    const searchTerm = searchInput.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    
    let filtered = cryptoData.filter(coin => 
        coin.name.toLowerCase().includes(searchTerm) || 
        coin.symbol.toLowerCase().includes(searchTerm)
    );
    
    if (activeFilter === 'gainers') {
        filtered = filtered.filter(coin => coin.change > 0).sort((a,b) => b.change - a.change);
    } else if (activeFilter === 'losers') {
        filtered = filtered.filter(coin => coin.change < 0).sort((a,b) => a.change - b.change);
    }
    
    renderCards(filtered);
}

searchInput.addEventListener('input', filterData);

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        filterData();
    });
});

// Update prices randomly every 3 seconds to simulate live data
setInterval(() => {
    cryptoData = cryptoData.map(coin => {
        const volatility = coin.price * 0.005; 
        const change = (Math.random() * volatility * 2) - volatility;
        const newPrice = Math.max(0.01, coin.price + change);
        const percentChange = ((newPrice - coin.price) / coin.price) * 100;
        
        return {
            ...coin,
            price: newPrice,
            change: coin.change + percentChange
        };
    });
    filterData();
}, 3000);

renderCards(cryptoData);
