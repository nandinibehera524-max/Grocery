const GROQ_API_KEY = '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';
const STORE_DATA = {
    name: "FreshNest Mart",
    location: "Near Vishal Mart Berhampur, Odisha, India",
    owner: "Nandini Behera",
    products: [
        { name: "Fresh Red Apples", price: 120, category: "fruit" },
        { name: "Organic Broccoli", price: 45, category: "fruit" },
        { name: "Fresh Milk (1L)", price: 60, category: "dairy" },
        { name: "Whole Wheat Bread", price: 35, category: "grains" },
        { name: "Oatmeal Cookies", price: 80, category: "snacks" },
        { name: "Basmati Rice (1kg)", price: 150, category: "grains" },
        { name: "Natural Honey", price: 250, category: "snacks" },
        { name: "Fresh Bananas", price: 60, category: "fruit" }
    ],
    delivery: "Fresh groceries delivered directly to your doorstep with quality and freshness guaranteed."
};

const chatWindow = document.getElementById('chatWindow');
const chatBubble = document.getElementById('chatBubble');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const sendMsg = document.getElementById('sendMsg');

// Toggle Chat Window
chatBubble.addEventListener('click', () => {
    const isHidden = chatWindow.style.display === 'none' || chatWindow.style.display === '';
    chatWindow.style.display = isHidden ? 'flex' : 'none';
    if (isHidden) chatInput.focus();
});

function closeChat() {
    chatWindow.style.display = 'none';
}

async function getChatbotResponse(userMessage) {
    appendMessage('bot', 'Thinking...');
    const botMessages = chatBody.querySelectorAll('.bot-message');
    const lastBotMessage = botMessages[botMessages.length - 1];

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `You are the AI Assistant for ${STORE_DATA.name}, a modern grocery shop. 
                        Store Info:
                        - Location: ${STORE_DATA.location}
                        - Owner: ${STORE_DATA.owner}
                        - Products: ${JSON.stringify(STORE_DATA.products)}
                        - Delivery: ${STORE_DATA.delivery}
                        Be helpful, polite, and fresh. Keep responses concise.`
                    },
                    { role: "user", content: userMessage }
                ]
            })
        });

        const data = await response.json();
        const botResponse = data.choices[0].message.content;
        lastBotMessage.innerText = botResponse;
        chatBody.scrollTop = chatBody.scrollHeight;
    } catch (error) {
        lastBotMessage.innerText = "Sorry, I'm having trouble connecting. Please try again later.";
        console.error('Groq API Error:', error);
    }
}

function appendMessage(sender, text) {
    const div = document.createElement('div');
    div.className = `message ${sender}-message`;
    div.innerText = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

sendMsg.addEventListener('click', () => {
    const msg = chatInput.value.trim();
    if (msg) {
        appendMessage('user', msg);
        chatInput.value = '';
        getChatbotResponse(msg);
    }
});

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMsg.click();
});
