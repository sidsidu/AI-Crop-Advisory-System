
const startBtn = document.getElementById('startBtn');
const inputSection = document.getElementById('inputSection');
const introSection = document.getElementById('introSection');
const getAdviceBtn = document.getElementById('getAdviceBtn');
const adviceSection = document.getElementById('adviceSection');
const adviceOutput = document.getElementById('adviceOutput');
const chatBtn = document.getElementById('chatBtn');
const chatSection = document.getElementById('chatSection');
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const sendChatBtn = document.getElementById('sendChatBtn');
const backBtn = document.getElementById('backBtn');
const againBtn = document.getElementById('againBtn');
const closeChatBtn = document.getElementById('closeChatBtn');

function show(el){ el.classList.remove('hidden') }
function hide(el){ el.classList.add('hidden') }

startBtn.addEventListener('click', () => {
  hide(introSection);
  show(inputSection);
});

backBtn?.addEventListener('click', () => {
  show(introSection);
  hide(inputSection);
});

againBtn?.addEventListener('click', () => {
  show(inputSection);
  hide(adviceSection);
});

getAdviceBtn.addEventListener('click', () => {
  const ph = parseFloat(document.getElementById('soilPh').value);
  const moisture = parseFloat(document.getElementById('soilMoisture').value);
  const pastCropsRaw = document.getElementById('pastCrops').value || '';
  const pastCrops = pastCropsRaw.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);

  if (isNaN(ph) || isNaN(moisture)) {
    alert('Please enter valid soil pH and moisture values.');
    return;
  }

  let recommended = [];
  if (ph >= 6 && ph <= 7 && moisture >= 40) {
    recommended = ['Rice', 'Wheat'];
  } else if (ph < 6) {
    recommended = ['Barley', 'Potato'];
  } else {
    recommended = ['Maize', 'Soybean'];
  }

  recommended = recommended.filter(r => !pastCrops.includes(r.toLowerCase()));

  const html = `
    <p><strong>Based on your inputs:</strong></p>
    <ul>${recommended.map(c => `<li>${c}</li>`).join('')}</ul>
    <p>Forecast yield: <strong>High</strong></p>
    <p>Profit Margin: <strong>Good</strong></p>
    <p>Sustainability Score: <strong>8/10</strong></p>
  `;
  adviceOutput.innerHTML = html;
  hide(inputSection);
  show(adviceSection);
});


function appendChat(sender, message){
  const el = document.createElement('div');
  el.innerHTML = `<strong>${sender}:</strong> ${message}`;
  chatBox.appendChild(el);
  chatBox.scrollTop = chatBox.scrollHeight;
}

chatBtn.addEventListener('click', () => {
  hide(adviceSection);
  show(chatSection);
  chatBox.innerHTML = '';
  appendChat('AI Assistant', 'Hello! Ask me anything about your crops or soil.');
});

sendChatBtn.addEventListener('click', async () => {
  const text = chatInput.value.trim();
  if (!text) return;
  appendChat('You', text);
  chatInput.value = '';

 
  appendChat('AI Assistant', 'Thanks — processing your question...');

  setTimeout(() => {
    appendChat('AI Assistant', 'Based on your inputs, maintain soil moisture between 40-60% and consider organic compost to improve pH balance.');
  }, 900);

});

closeChatBtn.addEventListener('click', () => {
  hide(chatSection);
  show(adviceSection);
});
