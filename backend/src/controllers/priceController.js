const axios = require('axios');

const searchCoin = async (req, res) => {
  try {
    const { search } = req.query;
    const url = `https://api.coinpaprika.com/v1/search?q=${search}&c=currencies`;
    const response = await axios.get(url);
    if (response.data && response.status === 200) {
      const data = response.data.currencies.map(coin => {
        const { id, name, symbol, ...otherData } = coin;
        return { id, name, symbol };
      });
      const filteredData = data.filter(coin => coin.symbol.toLowerCase() === search.toLowerCase());
      return res.json({ coinList: filteredData });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

const getPrice = async (req, res) => {
  try {
    const { coinId } = req.params;
    if (!coinId || coinId === null) {
      return res.status(404).json({ error: 'Thiếu coin id' });
    }
    const tickerUrl = `https://api.coinpaprika.com/v1/tickers/${coinId}`;
    const tickerResponse = await axios.get(tickerUrl);
    if (tickerResponse.status === 200) {
      const { quotes, ...otherData } = tickerResponse.data;
      const tokenPriceUSD = quotes.USD.price;
      return res.json({ price: tokenPriceUSD });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


const getMultiplePrices = async (req, res) => {
  try {
    const { symbols } = req.query;
    if (!symbols || symbols.length === 0) {
      return res.status(404).json({ error: 'Thiếu danh sách coin' });
    }
    const symbolList = symbols.split(',');
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  getPrice,
  searchCoin,
  getMultiplePrices,
};

// getCoinId('lab');