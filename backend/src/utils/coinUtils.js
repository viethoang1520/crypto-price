const getCoinId = async (symbol) => {
  // const url = `${process.env.BASE_API_URL}/search?q=${symbol}&c=currencies&limit=1`;
  const url = `https://api.coinpaprika.com/v1/search?q=${symbol}&c=currencies&limit=1`;
  const response = await axios.get(url);
  if (response.data && response.status === 200) {
    console.log(response.data)
    // return response.data.currencies[0].id;
  }
  return null
}

module.exports = {
  getCoinId,
};