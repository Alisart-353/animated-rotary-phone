// Sistema de chat con IA (preparado para integración con ChatGPT)
class AIAgent {
    constructor() {
        this.currentCountry = null;
        this.conversationHistory = [];
    }

    setCurrentCountry(countryId) {
        this.currentCountry = countryId;
        this.updateQuickQuestions();
    }

    updateQuickQuestions() {
        const container = document.getElementById('quick-questions');
        container.innerHTML = '';
        
        if (!this.currentCountry) {
            const questions = [
                '¿Cómo funciona esta app?',
                '¿Qué países puedo visitar?',
                '¿Cómo gano estrellas?'
            ];
            
            questions.forEach(q => this.addQuickQuestion(q, container));
            return;
        }
        
        const country = COUNTRIES_DATA[this.currentCountry];
        const questions = [
            `¿Qué idioma hablan en ${country.name}?`,
            `¿Qué comen en ${country.name}?`,
            `¿Cuál es la capital de ${country.name}?`,
            `Cuéntame sobre ${country.places[0]?.name || 'este país'}`
        ];
        
        questions.forEach(q => this.addQuickQuestion(q, container));
    }

    addQuickQuestion(question, container) {
        const btn = document.createElement('button');
        btn.className = 'quick-question';
        btn.textContent = question;
        btn.addEventListener('click', () => {
            this.askQuestion(question);
        });
        container.appendChild(btn);
    }

    askQuestion(question) {
        // Agregar pregunta del usuario
        this.addMessage(question, 'user');
        
        // Incrementar contador
        progressManager.incrementQuestionsAsked();
        
        // Generar respuesta
        setTimeout(() => {
            const answer = this.generateAnswer(question);
            this.addMessage(answer, 'agent');
        }, 500);
        
        // Limpiar input
        document.getElementById('chat-input').value = '';
    }

    generateAnswer(question) {
        const q = question.toLowerCase();
        
        // Respuestas generales
        if (q.includes('cómo funciona') || q.includes('qué es')) {
            return 'Esta es una app educativa donde viajas por el mundo, aprendes sobre diferentes países y juegas juegos divertidos. Cada país tiene lugares para explorar y juegos para completar. ¡Gana estrellas y desbloquea logros!';
        }
        
        if (q.includes('países') && q.includes('visitar')) {
            const countries = Object.values(COUNTRIES_DATA).map(c => c.name).join(', ');
            return `Puedes visitar estos países: ${countries}. ¡Y seguiremos agregando más!`;
        }
        
        if (q.includes('estrellas') || q.includes('gano')) {
            return 'Ganas estrellas completando juegos en cada país. Cada juego te da 1 estrella. ¡Intenta completar todos los juegos de cada país!';
        }
        
        // Respuestas específicas del país
        if (this.currentCountry) {
            const country = COUNTRIES_DATA[this.currentCountry];
            
            if (q.includes('idioma')) {
                return `En ${country.name} se habla ${country.language}. ${this.getLanguageFact(country.language)}`;
            }
            
            if (q.includes('comen') || q.includes('comida')) {
                const foods = country.culture.food.join(', ');
                return `En ${country.name} comen comidas deliciosas como: ${foods}. ¡Cada una tiene su propia historia!`;
            }
            
            if (q.includes('capital')) {
                return `La capital de ${country.name} es ${country.capital}. Es una ciudad muy importante donde vive mucha gente y están los edificios del gobierno.`;
            }
            
            if (q.includes('animales')) {
                const animals = country.culture.animals.join(', ');
                return `En ${country.name} puedes encontrar animales como: ${animals}. ¡Algunos son únicos de esta región!`;
            }
            
            if (q.includes('música')) {
                const music = country.culture.music.join(', ');
                return `La música típica de ${country.name} incluye: ${music}. ¡Cada ritmo cuenta una historia!`;
            }
            
            // Buscar en lugares
            for (const place of country.places) {
                if (q.includes(place.name.toLowerCase())) {
                    return `${place.icon} ${place.name}: ${place.description}. ${place.fact}`;
                }
            }
        }
        
        // Respuesta por defecto
        return 'Esa es una gran pregunta. Te recomiendo explorar los lugares del país y jugar los juegos para aprender más. ¡También puedes preguntarme sobre el idioma, la comida, la capital o los animales!';
    }

    getLanguageFact(language) {
        const facts = {
            'Español': 'Es uno de los idiomas más hablados del mundo, con más de 500 millones de personas.',
            'Inglés': 'Es el idioma más usado en internet y en la ciencia.',
            'Japonés': 'Tiene tres sistemas de escritura diferentes: hiragana, katakana y kanji.',
            'Árabe': 'Se escribe de derecha a izquierda y tiene una caligrafía muy hermosa.',
            'Francés': 'Es conocido como el idioma del amor y se habla en 5 continentes.'
        };
        
        return facts[language] || 'Es un idioma fascinante con su propia historia.';
    }

    addMessage(text, type) {
        const messagesContainer = document.getElementById('chat-messages');
        
        const message = document.createElement('div');
        message.className = `message ${type}-message`;
        
        const avatar = type === 'user' ? '👤' : '🤖';
        
        message.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-text">${text}</div>
        `;
        
        messagesContainer.appendChild(message);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Método para integración futura con ChatGPT API
    async askChatGPT(question) {
        // NOTA: Para producción, implementar llamada real a la API
        // const response = await fetch('https://api.openai.com/v1/chat/completions', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //         'Authorization': 'Bearer YOUR_API_KEY'
        //     },
        //     body: JSON.stringify({
        //         model: 'gpt-4',
        //         messages: [
        //             { role: 'system', content: 'Eres un guía educativo para niños...' },
        //             { role: 'user', content: question }
        //         ]
        //     })
        // });
        // return await response.json();
        
        return this.generateAnswer(question);
    }
}

// Instancia global
const aiAgent = new AIAgent();
