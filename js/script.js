const responses = {
    'hola': '¡Hola! ¿Cómo estás?',
    'adiós': '¡Adiós! Que tengas un buen día.',
    'como estas': 'Estoy bien, gracias por preguntar.',
    'qué puedes hacer': 'Puedo responder a tus preguntas básicas.',
    'que puedes hacer': 'Puedo responder a tus preguntas básicas.'
};

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(input) {
    const normalizedInput = input.toLowerCase().trim();

    return responses[normalizedInput] || 
        "Lo siento, no entiendo esa pregunta.";
}

function sendMessage() {
    const message = userInput.value.trim();

    if (message === '') return;

    addMessage(message, 'user');

    const botResponse = getBotResponse(message);

    setTimeout(() => {
        addMessage(botResponse, 'bot');
    }, 500);

    userInput.value = '';
}

sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});