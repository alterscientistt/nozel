document.addEventListener('DOMContentLoaded', () => {
    const ghost = document.getElementById('nozzy-ghost');
    const chatWindow = document.getElementById('chat-window');
    const closeBtn = document.getElementById('close-chat');
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    const messagesContainer = document.getElementById('chat-messages');

    // Toggle Chat
    ghost.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            userInput.focus();
            if (messagesContainer.children.length === 0) {
                // Initial greeting if empty
                setTimeout(() => {
                    addMessage("Boo! 👻 I'm Nozzy. minimal ghost, maximum help. How can I assist you?", 'bot');
                    showSuggestions(['Contact', 'Email', 'WhatsApp', 'More about me']);
                }, 500);
            }
        }
    });

    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Send Message
    function sendMessage(customText = null) {
        const text = customText || userInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            userInput.value = '';

            // Bot Response Simulation
            setTimeout(() => {
                const response = getBotResponse(text);
                addMessage(response, 'bot');
            }, 1000);
        }
    }

    sendBtn.addEventListener('click', () => sendMessage());
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.textContent = text;
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function showSuggestions(suggestions) {
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.classList.add('chat-suggestions');

        suggestions.forEach(text => {
            const chip = document.createElement('div');
            chip.classList.add('suggestion-chip');
            chip.textContent = text;
            chip.addEventListener('click', () => sendMessage(text));
            suggestionsDiv.appendChild(chip);
        });

        messagesContainer.appendChild(suggestionsDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function getBotResponse(input) {
        input = input.toLowerCase();

        if (input.includes('hello') || input.includes('hi')) return "Greetings, human! 👋 ready to explore the future?";
        if (input.includes('portfolio') || input.includes('work')) return "You can see the Projects section for some high-end digital crafts.";
        if (input.includes('number') || input.includes('phone') || input.includes('call')) return "+91 92349 46160";
        if (input.includes('contact') || input.includes('email')) return "Transmitting contact coordinates... 📡\nEmail: ashishkr870970367@gmail.com\nPhone: +91 92349 46160";
        if (input.includes('whatsapp')) return "Open a direct secure channel on WhatsApp:\n📲 +91 92349 46160";
        if (input.includes('skill') || input.includes('stack')) return "I run on React, Three.js, and pure energy. What about you?";
        if (input.includes('who are you')) return "I am Nozzy, the digital assistant for a CSE Graduate & Professional Web Architect.";
        if (input.includes('about') || input.includes('me')) return "I am a Professional Web Developer and CSE alumnus. 🎓\n\nI specialize in crafting high-performance, visually stunning websites of all types—from immersive portfolios to complex e-commerce systems. I turn bold ideas into digital reality.";

        return " fascinating... tell me more, or ask about my projects.";
    }
});
