/**
 * Spanish Vocabulary Flashcard MVP Application
 * Built with pico.css, Nord themes, and Freepik image integration
 * Supports Pimsleur levels 1-3 with fibonacci spaced repetition
 * ALL USER SETTINGS ARE PERSISTED BETWEEN SESSIONS
 */

class SpanishFlashcardMVP {
    constructor() {
        // Fibonacci intervals for spaced repetition (in minutes)
        this.fibonacciIntervals = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55];
        
        // App state
        this.currentLevel = 1;
        this.currentMode = 'picture'; // 'picture' or 'word'
        this.currentCardIndex = 0;
        this.userProgress = {};
        this.shuffledCards = [];
        this.filteredCards = [];
        this.isDarkTheme = true; // Default to dark theme
        this.fontSize = 1.0;
        
        // Card state management
        this._currentCardId = null;
        this._isTransitioning = false;
        
        // User preferences that are persisted
        this.userPreferences = {
            theme: 'dark',
            fontSize: 1.0,
            lastSelectedLevel: 1,
            lastSelectedMode: 'picture',
            showTutorial: true,
            autoPlayAudio: false,
            cardFlipDelay: 1000, // milliseconds
            preferredLanguage: 'es-ES',
            saveProgress: true,
            reducedMotion: false,
            highContrast: false,
            compactView: false
        };
        
        // Freepik image cache
        this.imageCache = new Map();
        this.loadingStates = new Map();
        
        // DOM elements
        this.elements = {};
        
        this.init();
    }
    
    async init() {
        this.setupElements();
        this.populateLevelSelect(); // Dynamically populate level dropdown from vocabulary data
        this.loadUserPreferences(); // Load ALL preferences
        this.loadProgress();
        this.setupEventListeners();
        this.initializeCards();
        this.displayFlashcard();
        this.updateProgressDisplay();
        
        console.log('Spanish Flashcard MVP initialized successfully!');
        const vocab = this.getVocabulary();
        console.log(`Total vocabulary: ${this.getTotalWords()} words across ${Object.keys(vocab).filter(k => k !== 'levelDescriptions').length} levels`);
    }
    
    setupElements() {
        this.elements = {
            themeToggle: document.getElementById('themeToggle'),
            fontSmaller: document.getElementById('fontSmaller'),
            fontLarger: document.getElementById('fontLarger'),
            levelSelect: document.getElementById('levelSelect'),
            modeSelect: document.getElementById('modeSelect'),
            startBtn: document.getElementById('startBtn'),
            flashcard: document.getElementById('flashcard'),
            flashcardContent: document.getElementById('flashcardContent'),
            modeIndicator: document.getElementById('modeIndicator'),
            totalCards: document.getElementById('totalCards'),
            masteredCards: document.getElementById('masteredCards'),
            learningCards: document.getElementById('learningCards'),
            reviewCards: document.getElementById('reviewCards'),
            progressBar: document.getElementById('progressBar'),
            progressPercentage: document.getElementById('progressPercentage'),
            nextReview: document.getElementById('nextReview'),
            imagesContainer: document.getElementById('imagesContainer')
        };

        // Ensure imagesContainer is inside the single flashcard content area
        if (this.elements.imagesContainer && this.elements.flashcardContent) {
            if (this.elements.imagesContainer.parentElement !== this.elements.flashcardContent) {
                this.elements.flashcardContent.appendChild(this.elements.imagesContainer);
            }
        }

        // Track which side is currently showing (front by default)
        this.isShowingBack = false;
    }
    
    // Get vocabulary data with proper access pattern
    getVocabulary() {
        return window.SpanishVocabMVP?.vocabulary || window.vocabularyMVP || {};
    }
    
    // Dynamically populate level selection dropdown from vocabulary data
    populateLevelSelect() {
        const levelSelect = this.elements.levelSelect;
        if (!levelSelect) return;
        
        // Clear existing options
        levelSelect.innerHTML = '';
        
        const vocab = this.getVocabulary();
        
        // Populate options dynamically from vocabulary data
        Object.keys(vocab).forEach(level => {
            if (level !== 'levelDescriptions' && !isNaN(parseInt(level))) {
                const levelNum = parseInt(level);
                const words = vocab[level];
                const description = vocab.levelDescriptions?.[level] || `Level ${level}`;
                const option = document.createElement('option');
                option.value = level;
                option.textContent = `Level ${level} - ${description} (${words.length} words)`;
                levelSelect.appendChild(option);
            }
        });
    }
    
    // USER PREFERENCES PERSISTENCE SYSTEM
    loadUserPreferences() {
        try {
            const savedPrefs = localStorage.getItem('spanishFlashcardsUserPreferences');
            if (savedPrefs) {
                this.userPreferences = { ...this.userPreferences, ...JSON.parse(savedPrefs) };
            }
            
            // Apply loaded preferences
            this.applyUserPreferences();
            
        } catch (error) {
            console.error('Error loading user preferences:', error);
            // Keep default preferences
        }
    }
    
    saveUserPreferences() {
        try {
            // Update current preferences with current state
            this.userPreferences.theme = this.isDarkTheme ? 'dark' : 'light';
            this.userPreferences.fontSize = this.fontSize;
            this.userPreferences.lastSelectedLevel = this.currentLevel;
            this.userPreferences.lastSelectedMode = this.currentMode;
            
            localStorage.setItem('spanishFlashcardsUserPreferences', JSON.stringify(this.userPreferences));
            
        } catch (error) {
            console.error('Error saving user preferences:', error);
        }
    }
    
    applyUserPreferences() {
        // Apply theme
        this.isDarkTheme = this.userPreferences.theme === 'dark';
        this.applyTheme();
        
        // Apply font size
        this.fontSize = this.userPreferences.fontSize;
        document.documentElement.style.setProperty('--font-size', `${this.fontSize}rem`);
        
        // Apply UI preferences
        this.applyUIPreferences();
    }
    
    applyUIPreferences() {
        // Apply reduced motion preference
        if (this.userPreferences.reducedMotion) {
            document.documentElement.style.setProperty('--transition-duration', '0s');
        }
        
        // Apply high contrast preference
        if (this.userPreferences.highContrast) {
            document.body.classList.add('high-contrast');
        } else {
            document.body.classList.remove('high-contrast');
        }
        
        // Apply compact view preference
        if (this.userPreferences.compactView) {
            document.body.classList.add('compact-view');
        } else {
            document.body.classList.remove('compact-view');
        }
    }
    
    updatePreference(key, value) {
        this.userPreferences[key] = value;
        this.saveUserPreferences();
    }
    
    // Freepik Image Fetching System
    async fetchFreepikImages(searchTerm, count = 3, hideLabel = false) {
    const cacheKey = `freepik_${searchTerm}_${count}_${hideLabel}`;
        
        // Check cache first
        if (this.imageCache.has(cacheKey)) {
            console.log(`Using cached images for: ${searchTerm}`);
            return this.imageCache.get(cacheKey);
        }
        
        try {
            console.log(`Fetching Freepik images for: ${searchTerm}`);
            const searchUrl = `https://www.freepik.com/free-photos-vectors/${encodeURIComponent(searchTerm)}`;
            
            // For MVP, we'll create realistic placeholder images based on search terms
            // If hideLabel is true we won't draw the search term text on the image
            // In production, this would make a request to a backend that scrapes Freepik
            const images = this.generatePlaceholderImages(searchTerm, count, { hideLabel });
            
            // Cache the results
            this.imageCache.set(cacheKey, images);
            
            console.log(`Generated ${images.length} images for: ${searchTerm}`);
            return images;
            
        } catch (error) {
            console.error(`Error fetching images for "${searchTerm}":`, error);
        return this.generatePlaceholderImages(searchTerm, count, { hideLabel });
        }
    }
    
    generatePlaceholderImages(searchTerm, count, opts = { hideLabel: false }) {
        const images = [];
        const hideLabel = !!opts.hideLabel;
        
        // Create different placeholder images for each search term
        for (let i = 0; i < count; i++) {
            const canvas = document.createElement('canvas');
            canvas.width = 800;
            canvas.height = 800;
            const ctx = canvas.getContext('2d');
            
            // Color scheme based on search term
            const colors = this.getColorScheme(searchTerm, i);
            const gradient = ctx.createLinearGradient(0, 0, 800, 800);
            gradient.addColorStop(0, colors[0]);
            gradient.addColorStop(1, colors[1]);
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 800, 800);
            
            // Optionally add search term text (disabled in picture-front mode)
            ctx.fillStyle = 'white';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            if (!hideLabel) {
                ctx.font = 'bold 64px Arial';
                const truncatedText = searchTerm.length > 12 ?
                    searchTerm.substring(0, 12) + '...' : searchTerm;
                ctx.fillText(truncatedText, 400, 360);
            }
            // Add icon/emoji based on search term (always present)
            ctx.font = '128px Arial';
            const icon = this.getIconForSearchTerm(searchTerm);
            ctx.fillText(icon, 400, hideLabel ? 400 : 520);
            
            const dataUrl = canvas.toDataURL('image/png');
            images.push({
                src: dataUrl,
                alt: `${searchTerm} illustration`,
                source: 'placeholder'
            });
        }
        
        return images;
    }
    
    getColorScheme(searchTerm, index) {
        const schemes = {
            // Level 1 - Greetings
            'hola': [['#4ECDC4', '#44A08D'], ['#45B7D1', '#96CEB4'], ['#88C0D0', '#81A1C1']],
            'adiós': [['#5E81AC', '#81A1C1'], ['#88C0D0', '#8FBCBB'], ['#B48EAD', '#D08770']],
            'gracias': [['#A3BE8C', '#EBCB8B'], ['#8FBCBB', '#88C0D0'], ['#EBCB8B', '#D08770']],
            'por favor': [['#88C0D0', '#5E81AC'], ['#81A1C1', '#5E81AC'], ['#8FBCBB', '#88C0D0']],
            'sí': [['#A3BE8C', '#8FBCBB'], ['#EBCB8B', '#A3BE8C'], ['#88C0D0', '#81A1C1']],
            'no': [['#BF616A', '#D08770'], ['#B48EAD', '#88C0D0'], ['#81A1C1', '#5E81AC']],
            'buenos días': [['#EBCB8B', '#D08770'], ['#A3BE8C', '#88C0D0'], ['#8FBCBB', '#81A1C1']],
            'buenas noches': [['#5E81AC', '#434C5E'], ['#4C566A', '#2E3440'], ['#3B4252', '#2E3440']],
            'lo siento': [['#B48EAD', '#D08770'], ['#BF616A', '#B48EAD'], ['#D08770', '#EBCB8B']],
            'de nada': [['#A3BE8C', '#EBCB8B'], ['#88C0D0', '#8FBCBB'], ['#81A1C1', '#5E81AC']],
            // Level 2 - Numbers & Colors
            'uno': [['#5E81AC', '#81A1C1'], ['#88C0D0', '#8FBCBB'], ['#81A1C1', '#5E81AC']],
            'dos': [['#88C0D0', '#8FBCBB'], ['#8FBCBB', '#A3BE8C'], ['#81A1C1', '#88C0D0']],
            'tres': [['#A3BE8C', '#8FBCBB'], ['#88C0D0', '#81A1C1'], ['#8FBCBB', '#88C0D0']],
            'rojo': [['#BF616A', '#D08770'], ['#D08770', '#EBCB8B'], ['#BF616A', '#B48EAD']],
            'azul': [['#5E81AC', '#81A1C1'], ['#81A1C1', '#88C0D0'], ['#5E81AC', '#88C0D0']],
            'verde': [['#A3BE8C', '#8FBCBB'], ['#8FBCBB', '#88C0D0'], ['#A3BE8C', '#EBCB8B']],
            'amarillo': [['#EBCB8B', '#D08770'], ['#D08770', '#BF616A'], ['#EBCB8B', '#A3BE8C']],
            'negro': [['#2E3440', '#3B4252'], ['#3B4252', '#434C5E'], ['#434C5E', '#4C566A']],
            'blanco': [['#ECEFF4', '#E5E9F0'], ['#E5E9F0', '#D8DEE9'], ['#D8DEE9', '#ECEFF4']],
            'cinco': [['#B48EAD', '#88C0D0'], ['#88C0D0', '#81A1C1'], ['#81A1C1', '#5E81AC']],
            // Level 3 - Family & Food
            'familia': [['#8FBCBB', '#88C0D0'], ['#88C0D0', '#81A1C1'], ['#A3BE8C', '#8FBCBB']],
            'padre': [['#5E81AC', '#434C5E'], ['#434C5E', '#4C566A'], ['#5E81AC', '#81A1C1']],
            'madre': [['#B48EAD', '#D08770'], ['#D08770', '#EBCB8B'], ['#B48EAD', '#88C0D0']],
            'hijo': [['#81A1C1', '#88C0D0'], ['#88C0D0', '#8FBCBB'], ['#81A1C1', '#5E81AC']],
            'hija': [['#B48EAD', '#88C0D0'], ['#88C0D0', '#8FBCBB'], ['#B48EAD', '#D08770']],
            'comida': [['#D08770', '#EBCB8B'], ['#EBCB8B', '#A3BE8C'], ['#D08770', '#BF616A']],
            'agua': [['#88C0D0', '#8FBCBB'], ['#8FBCBB', '#81A1C1'], ['#88C0D0', '#5E81AC']],
            'pan': [['#D08770', '#EBCB8B'], ['#EBCB8B', '#D08770'], ['#A3BE8C', '#EBCB8B']],
            'café': [['#4C566A', '#3B4252'], ['#3B4252', '#2E3440'], ['#434C5E', '#4C566A']],
            'manzana': [['#BF616A', '#D08770'], ['#A3BE8C', '#EBCB8B'], ['#BF616A', '#A3BE8C']]
        };
        
        const termSchemes = schemes[searchTerm] || [['#88C0D0', '#8FBCBB'], ['#81A1C1', '#5E81AC'], ['#8FBCBB', '#A3BE8C']];
        return termSchemes[index % termSchemes.length];
    }
    
    getIconForSearchTerm(searchTerm) {
        const icons = {
            // Level 1 - Greetings
            'hola': '👋',
            'adiós': '👋',
            'gracias': '🙏',
            'por favor': '🙏',
            'sí': '✅',
            'no': '❌',
            'buenos días': '🌅',
            'buenas noches': '🌙',
            'lo siento': '😔',
            'de nada': '😊',
            // Level 2 - Numbers & Colors
            'uno': '1️⃣',
            'dos': '2️⃣',
            'tres': '3️⃣',
            'rojo': '🔴',
            'azul': '🔵',
            'verde': '🟢',
            'amarillo': '🟡',
            'negro': '⚫',
            'blanco': '⚪',
            'cinco': '5️⃣',
            // Level 3 - Family & Food
            'familia': '👨‍👩‍👧‍👦',
            'padre': '👨',
            'madre': '👩',
            'hijo': '👦',
            'hija': '👧',
            'comida': '🍽️',
            'agua': '💧',
            'pan': '🍞',
            'café': '☕',
            'manzana': '🍎'
        };
        
        return icons[searchTerm] || '📚';
    }
    
    // Theme Management
    toggleTheme() {
        this.isDarkTheme = !this.isDarkTheme;
        this.applyTheme();
        this.saveUserPreferences();
    }
    
    applyTheme() {
        const theme = this.isDarkTheme ? 'dark' : 'light';
        document.body.setAttribute('data-theme', theme);
        this.elements.themeToggle.textContent = this.isDarkTheme ? '☀️' : '🌙';
    }
    
    // Font Management
    adjustFontSize(delta) {
        this.fontSize = Math.max(0.8, Math.min(1.5, this.fontSize + delta));
        document.documentElement.style.setProperty('--font-size', `${this.fontSize}rem`);
        this.saveUserPreferences();
    }
    
    // Progress Management
    loadProgress() {
        const saved = localStorage.getItem('spanishFlashcardsProgress');
        if (saved) {
            this.userProgress = JSON.parse(saved);
        }
    }
    
    saveProgress() {
        if (this.userPreferences.saveProgress) {
            localStorage.setItem('spanishFlashcardsProgress', JSON.stringify(this.userProgress));
        }
    }
    
    getWordProgress(wordId) {
        return this.userProgress[wordId] || { 
            level: 0, 
            lastReviewed: 0, 
            nextReview: 0, 
            successCount: 0, 
            failCount: 0 
        };
    }
    
    updateWordProgress(wordId, success) {
        const progress = this.getWordProgress(wordId);
        
        if (success) {
            progress.level = Math.min(progress.level + 1, this.fibonacciIntervals.length - 1);
            progress.successCount = (progress.successCount || 0) + 1;
            progress.lastReviewed = Date.now();
            progress.nextReview = progress.lastReviewed + (this.fibonacciIntervals[progress.level] * 60 * 1000);
        } else {
            progress.level = Math.max(0, progress.level - 1);
            progress.failCount = (progress.failCount || 0) + 1;
            progress.lastReviewed = Date.now();
            progress.nextReview = progress.lastReviewed + (this.fibonacciIntervals[0] * 60 * 1000);
        }
        
        this.userProgress[wordId] = progress;
        this.saveProgress();
    }

    // Handle user rating (Got it / Need practice)
    async handleCardRating(success) {
        if (this._isTransitioning) {
            console.log('Ignoring rating while transition in progress');
            return;
        }

        const content = this._currentDisplayedCard;
        const card = content?.originalCard || this._currentWord || this.getCurrentCard();
        if (!card) return;

        const inferredIndex = typeof card.index === 'number' ? card.index : this.filteredCards.indexOf(card);
        const wordId = card.wordId || card.id || `${this.currentLevel}-${inferredIndex >= 0 ? inferredIndex : this.currentCardIndex}` || `${card.spanish}-${card.english}`;

        this.updateWordProgress(wordId, !!success);

        this._currentDisplayedCard = null;
        this._currentWord = null;
        this._currentCardId = null;
        this.isShowingBack = false;

        this.currentCardIndex = Math.min(this.currentCardIndex + 1, Math.max(0, this.filteredCards.length));

        if (this.currentCardIndex >= this.filteredCards.length) {
            this.elements.flashcardContent.innerHTML = '<p>All cards reviewed for now — great work! 🎉</p>';
            this.updateFlashcardSide();
            this.updateProgressDisplay();
            return;
        }

        await this.displayFlashcard();
        this.updateProgressDisplay();
    }
    
    // Card Management
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    getDueCards() {
        const vocab = this.getVocabulary();
        const levelWords = vocab[this.currentLevel] || [];
        const now = Date.now();
        const dueCards = [];
        
        levelWords.forEach((word, index) => {
            const wordId = `${this.currentLevel}-${index}`;
            const progress = this.getWordProgress(wordId);
            
            if (progress.nextReview <= now) {
                dueCards.push({
                    ...word,
                    wordId,
                    index
                });
            }
        });
        
        return dueCards.length > 0 ? dueCards : levelWords.map((word, index) => ({
            ...word,
            wordId: `${this.currentLevel}-${index}`,
            index
        }));
    }
    
    initializeCards() {
        const dueCards = this.getDueCards();
        this.shuffledCards = this.shuffleArray(dueCards);
        this.filteredCards = [...this.shuffledCards];
        this.currentCardIndex = 0;
    }
    
    getCurrentCard() {
        console.log('getCurrentCard called:');
        console.log('- filteredCards length:', this.filteredCards.length);
        console.log('- currentCardIndex:', this.currentCardIndex);
        console.log('- filteredCards array:', this.filteredCards);
        
        if (this.filteredCards.length === 0) {
            console.log('No cards in filteredCards array!');
            return null;
        }
        
        if (this.currentCardIndex >= this.filteredCards.length) {
            console.log('Current card index out of bounds!');
            return null;
        }
        
        const card = this.filteredCards[this.currentCardIndex];
        console.log('Retrieved card:', card);
        return card;
    }
    
    // Display Functions
    // Prepare complete card content (front and back) for display
    async prepareCardContent(card) {
        if (!card) return null;
        
        const fallbackIndex = typeof card.index === 'number' ? card.index : this.filteredCards.indexOf(card);
        const cardId = card.wordId || card.id || `${this.currentLevel}-${fallbackIndex >= 0 ? fallbackIndex : 0}` || `${card.spanish}-${card.english}`;
        let frontContent, backContent, imagePromise;

        // Create a unified content object that stays consistent
        const unifiedContent = {
            spanish: card.spanish,
            english: card.english,
            phonetic: card.phonetic,
            partOfSpeech: card.partOfSpeech,
            gender: card.gender,
            examples: card.examples
        };

        // Prepare back content (same for all modes)
        backContent = `
            <div class="word-info">
                <div class="word-header">
                    <div class="spanish-word">${unifiedContent.spanish}</div>
                    <button class="audio-btn" onclick="app.playPronunciation('${unifiedContent.spanish}', event)">🔊</button>
                </div>
                <div class="english-meaning">${unifiedContent.english}</div>
                <div class="word-details">
                    <div class="detail-item">
                        <span class="detail-label">Phonetic:</span> ${unifiedContent.phonetic}
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Part of Speech:</span> ${unifiedContent.partOfSpeech}
                    </div>
                    ${unifiedContent.gender ? `<div class="detail-item">
                        <span class="detail-label">Gender:</span> ${unifiedContent.gender}
                    </div>` : ''}
                </div>
                ${unifiedContent.examples ? `
                <div class="examples">
                    <div class="example-item">
                        <strong>ES:</strong> ${unifiedContent.examples.spanish}
                    </div>
                    <div class="example-item">
                        <strong>EN:</strong> ${unifiedContent.examples.english}
                    </div>
                </div>` : ''}
            </div>
        `;

        // Prepare front content based on mode
        if (this.currentMode === 'picture') {
            imagePromise = this.fetchFreepikImages(card.freepikSearch, 1, true);
            frontContent = `<span class="visually-hidden">Picture prompt – recall the Spanish word shown.</span>`;
        } else {
            frontContent = `
                <div class="spanish-word">${unifiedContent.spanish}</div>
                <p style="color: var(--muted); margin-top: 10px;">Think of the English meaning</p>
                <button class="audio-btn" onclick="app.playPronunciation('${unifiedContent.spanish}', event)">🔊</button>
            `;
        }

        return {
            cardId,
            originalCard: card,
            unifiedContent, // Store the unified content for consistent access
            frontContent,
            backContent,
            imagePromise,
            search: card.freepikSearch
        };
    }

    async displayFlashcard() {
        const card = this.getCurrentCard();
        if (!card) {
            this._currentWord = null;
            this._currentDisplayedCard = null;
            this._currentCardId = null;
            this.elements.flashcardContent.innerHTML = '<p>All cards mastered! 🎉</p><p>Great job!</p>';
            this.updateFlashcardSide();
            return;
        }

        this._currentWord = card;

        const content = await this.prepareCardContent(card);
        if (!content) return;

        this._currentCardId = content.cardId;
        this._currentCardSearch = content.search;
        this._currentDisplayedCard = content;
        this.isShowingBack = false;

        this.elements.modeIndicator.textContent = this.currentMode === 'picture' ? 'Picture Mode' : 'Word Mode';

        await this.renderPreparedContent(content);
    }

    // Reset card state (front visible)
    resetCardState() {
        this.isShowingBack = false;
        this.updateFlashcardSide();
    }

    updateFlashcardSide() {
        const flashcardEl = this.elements.flashcard;
        if (!flashcardEl) return;

        flashcardEl.classList.toggle('showing-back', this.isShowingBack);
    }

    // Render front content depending on mode
    async renderPreparedContent(content) {
        if (!content || !content.unifiedContent) {
            console.error('Invalid content object:', content);
            return;
        }

        const imagesContainer = this.elements.imagesContainer;
        const { cardId, unifiedContent, imagePromise } = content;

        this.updateFlashcardSide();

        await this.swapContent(this.isShowingBack ? content.backContent : content.frontContent);

        if (this.currentMode === 'picture' && !this.isShowingBack) {
            if (imagesContainer) {
                if (!this.elements.flashcardContent.contains(imagesContainer)) {
                    this.elements.flashcardContent.appendChild(imagesContainer);
                }
                imagesContainer.style.display = 'grid';
            }

            const vocabularyImage = document.getElementById('vocabularyImage1');
            const imageWrapper = vocabularyImage?.closest('.image-wrapper');
            const placeholder = imageWrapper?.querySelector('.image-placeholder');
            const errorDiv = imageWrapper?.querySelector('.image-error');

            if (placeholder) placeholder.style.display = 'flex';
            if (errorDiv) errorDiv.style.display = 'none';
            if (vocabularyImage) vocabularyImage.style.display = 'none';

            if (imagePromise) {
                try {
                    const images = await imagePromise;

                    const activeContent = this._currentDisplayedCard;
                    if (cardId !== this._currentCardId || !activeContent || activeContent.cardId !== cardId) {
                        console.warn('[Content Mismatch]', {
                            expected: cardId,
                            currentCardId: this._currentCardId,
                            activeCardId: activeContent?.cardId
                        });
                        return;
                    }

                    if (activeContent.originalCard?.wordId && activeContent.originalCard.wordId !== cardId) {
                        console.warn('[Content State Mismatch]', {
                            expected: cardId,
                            activeCardId: activeContent.originalCard.wordId
                        });
                        return;
                    }

                    if (vocabularyImage && images.length > 0) {
                        vocabularyImage.dataset.cardId = cardId;
                        vocabularyImage.dataset.spanish = unifiedContent.spanish;
                        vocabularyImage.src = images[0].src;
                        vocabularyImage.alt = images[0].alt || unifiedContent.english;

                        vocabularyImage.onload = () => {
                            if (placeholder) placeholder.style.display = 'none';
                            vocabularyImage.style.display = 'block';
                        };

                        vocabularyImage.onerror = () => {
                            console.error('[renderPreparedContent:imageOnError]', {
                                cardId: this._currentCardId,
                                spanish: unifiedContent.spanish
                            });
                            vocabularyImage.style.display = 'none';
                            if (placeholder) placeholder.style.display = 'none';
                            if (errorDiv) errorDiv.style.display = 'flex';
                        };
                    } else {
                        if (placeholder) placeholder.style.display = 'none';
                        if (errorDiv) errorDiv.style.display = 'flex';
                    }
                } catch (error) {
                    console.error('[renderPreparedContent:imageError]', error);
                    if (placeholder) placeholder.style.display = 'none';
                    if (errorDiv) errorDiv.style.display = 'flex';
                    if (imagesContainer) imagesContainer.style.display = 'none';
                }
            }
        } else if (imagesContainer) {
            imagesContainer.style.display = 'none';
        }
    }

    // Render back / answer content with synchronization validation
    async renderBack(card) {
        if (!card) return;

        // Validate card matches current state
        const cardId = card.id || `${card.spanish}-${card.english}`;
        if (cardId !== this._currentCardId) {
            console.warn('Card mismatch in renderBack, resetting to safe state');
            await this.displayFlashcard();
            return;
        }

        // Hide images container while showing answer
        if (this.elements.imagesContainer) this.elements.imagesContainer.style.display = 'none';

        const backHtml = `
            <div class="word-info">
                <div class="word-header">
                    <div class="spanish-word">${card.spanish}</div>
                    <button class="audio-btn" onclick="app.playPronunciation('${card.spanish}', event)">🔊</button>
                </div>
                <div class="english-meaning">${card.english}</div>
                <div class="word-details">
                    <div class="detail-item">
                        <span class="detail-label">Phonetic:</span> ${card.phonetic}
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Part of Speech:</span> ${card.partOfSpeech}
                    </div>
                    ${card.gender ? `<div class="detail-item">
                        <span class="detail-label">Gender:</span> ${card.gender}
                    </div>` : ''}
                </div>
                <div class="examples">
                    <div class="example-item">
                        <strong>ES:</strong> ${card.examples.spanish}
                    </div>
                    <div class="example-item">
                        <strong>EN:</strong> ${card.examples.english}
                    </div>
                </div>
            </div>
        `;

        await this.swapContent(backHtml);
    }

    // Swap content within the single card with a dissolve effect and state locking
    async swapContent(html) {
        const container = this.elements.flashcardContent;
        const duration = 250; // ms, should match CSS

        if (this._isTransitioning) {
            console.log('Content swap already in progress, queuing request');
            await new Promise(resolve => setTimeout(resolve, duration * 2));
            return this.swapContent(html);
        }

        return new Promise((resolve) => {
            if (!container) return resolve();

            this._isTransitioning = true;

            // Start fade-out
            container.classList.add('fade-out');

            // After fade-out duration, replace content and fade-in
            setTimeout(() => {
                container.innerHTML = html;
                container.classList.remove('fade-out');
                container.classList.add('fade-in');

                // Remove fade-in after duration and release lock
                setTimeout(() => {
                    container.classList.remove('fade-in');
                    this._isTransitioning = false;
                    resolve();
                }, duration);
            }, duration);
        });
    }

    // Toggle flip: swap front/back content in the same element using unified content
    async toggleCardFlip() {

        if (this._isTransitioning) {
            console.log('Card transition in progress, ignoring flip request');
            return;
        }

        if (!this._currentDisplayedCard?.unifiedContent) {
            console.error('Cannot flip card: missing unified content');
            return;
        }

        const previousState = this.isShowingBack;
        this.isShowingBack = !previousState;

        const contentBefore = this._currentDisplayedCard?.unifiedContent;
        await this.renderPreparedContent(this._currentDisplayedCard);
        
        if (this._currentDisplayedCard?.unifiedContent !== contentBefore) {
            console.error('Content changed during flip!', {
                before: contentBefore,
                after: this._currentDisplayedCard?.unifiedContent
            });
            this.isShowingBack = previousState;
            await this.renderPreparedContent(this._currentDisplayedCard);
            return;
        }
    }
    
    playPronunciation(word, event) {
        // Stop event from bubbling up to parent flashcard element
        if (event) {
            event.stopPropagation();
            event.preventDefault();
        }
        
        if (this.userPreferences.autoPlayAudio) {
            return; // Auto-play is handled elsewhere
        }
        
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.lang = this.userPreferences.preferredLanguage;
            utterance.rate = 0.8;
            utterance.pitch = 1.0;
            
            const voices = speechSynthesis.getVoices();
            const preferredVoice = voices.find(voice =>
                voice.lang === this.userPreferences.preferredLanguage
            ) || voices.find(voice =>
                voice.lang.startsWith('es') || voice.name.includes('Spanish')
            );
            
            if (preferredVoice) {
                utterance.voice = preferredVoice;
            }
            
            speechSynthesis.speak(utterance);
        }
    }
    
    updateProgressDisplay() {
        const vocab = this.getVocabulary();
        const levelWords = vocab[this.currentLevel] || [];
        const now = Date.now();

        let mastered = 0;
        let learning = 0;
        let dueForReview = 0;

        levelWords.forEach((word, index) => {
            const wordId = `${this.currentLevel}-${index}`;
            const progress = this.getWordProgress(wordId);

            if (progress.level >= this.fibonacciIntervals.length - 1) {
                mastered++;
            } else if (progress.level > 0) {
                learning++;
            }

            if (progress.nextReview <= now) {
                dueForReview++;
            }
        });

        const totalWords = levelWords.length;
        const progressPercentage = totalWords ? Math.round(((mastered + learning) / totalWords) * 100) : 0;

        if (this.elements.totalCards) this.elements.totalCards.textContent = totalWords;
        if (this.elements.masteredCards) this.elements.masteredCards.textContent = mastered;
        if (this.elements.learningCards) this.elements.learningCards.textContent = learning;
        if (this.elements.reviewCards) this.elements.reviewCards.textContent = dueForReview;
        if (this.elements.progressPercentage) this.elements.progressPercentage.textContent = `${progressPercentage}%`;
        if (this.elements.progressBar) this.elements.progressBar.style.width = `${progressPercentage}%`;

        const nextCard = this.getCurrentCard();
        if (nextCard && this.elements.nextReview) {
            const nextProgress = this.getWordProgress(nextCard.wordId);
            const nextReviewTime = new Date(nextProgress.nextReview);
            this.elements.nextReview.textContent = `Next review: ${nextReviewTime.toLocaleTimeString()}`;
        } else if (this.elements.nextReview) {
            this.elements.nextReview.textContent = 'All cards mastered!';
        }
    }

    filterCards(query) {
        this.searchQuery = query.toLowerCase();
        if (!this.searchQuery) {
            this.filteredCards = [...this.shuffledCards];
            return;
        }
        
        this.filteredCards = this.shuffledCards.filter(card => 
            card.spanish.toLowerCase().includes(this.searchQuery) ||
            card.english.toLowerCase().includes(this.searchQuery) ||
            (card.phonetic && card.phonetic.toLowerCase().includes(this.searchQuery))
        );
        
        this.currentCardIndex = 0;
        this.displayFlashcard();
    }
    
    setupEventListeners() {
        // Theme toggle
        this.elements.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Font controls
        this.elements.fontSmaller.addEventListener('click', () => this.adjustFontSize(-0.1));
        this.elements.fontLarger.addEventListener('click', () => this.adjustFontSize(0.1));
        
        // Level selection (persist)
        this.elements.levelSelect.addEventListener('change', (e) => {
            this.currentLevel = parseInt(e.target.value);
            this.updatePreference('lastSelectedLevel', this.currentLevel);
            this.initializeCards();
            this.displayFlashcard();
            this.updateProgressDisplay();
        });
        
        // Mode selection (persist)
        this.elements.modeSelect.addEventListener('change', (e) => {
            this.currentMode = e.target.value;
            this.updatePreference('lastSelectedMode', this.currentMode);
            this.displayFlashcard();
        });
        
        this.elements.startBtn.addEventListener('click', () => {
            this.initializeCards();
            this.displayFlashcard();
            this.updateProgressDisplay();
        });
        
        // Flashcard flip
        this.elements.flashcard.addEventListener('click', () => this.toggleCardFlip());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
        
        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
        
        // Page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                // Page became visible, save any pending data
                this.saveUserPreferences();
                this.saveProgress();
            }
        });
        
        // Window unload
        window.addEventListener('beforeunload', () => {
            this.saveUserPreferences();
            this.saveProgress();
        });
    }
    
    handleKeyboardShortcuts(e) {
        const card = this.getCurrentCard();
        if (!card) return;
        
        switch(e.key) {
            case ' ':
            case 'Enter':
                e.preventDefault();
                this.toggleCardFlip();
                break;
            case '1':
            case 'ArrowLeft':
                e.preventDefault();
                this.handleCardRating(false);
                break;
            case '2':
            case 'ArrowRight':
                e.preventDefault();
                this.handleCardRating(true);
                break;
            case 'Escape':
                e.preventDefault();
                // Escape key handled for reset - no search functionality
                break;
        }
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - need practice
                this.handleCardRating(false);
            } else {
                // Swipe right - got it
                this.handleCardRating(true);
            }
        }
    }
    
    getTotalWords() {
        const vocab = this.getVocabulary();
        // Only count numeric level arrays, not metadata properties
        return Object.keys(vocab)
            .filter(key => key !== 'levelDescriptions' && !isNaN(parseInt(key)))
            .map(key => vocab[key].length)
            .reduce((sum, count) => sum + count, 0);
    }
    
    // Export progress
    exportProgress() {
        const progressData = {
            userProgress: this.userProgress,
            userPreferences: this.userPreferences,
            exportDate: new Date().toISOString(),
            level: this.currentLevel,
            totalWords: this.getTotalWords(),
            statistics: {
                totalMastered: Object.values(this.userProgress)
                    .filter(p => p.level >= this.fibonacciIntervals.length - 1).length,
                totalLearning: Object.values(this.userProgress)
                    .filter(p => p.level > 0 && p.level < this.fibonacciIntervals.length - 1).length,
                totalReviewed: Object.values(this.userProgress)
                    .filter(p => p.lastReviewed > 0).length
            }
        };
        
        const blob = new Blob([JSON.stringify(progressData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `spanish-flashcards-mvp-progress-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    // Reset all settings and data
    resetAllSettings() {
        if (confirm('Are you sure you want to reset all settings and progress? This cannot be undone.')) {
            localStorage.removeItem('spanishFlashcardsUserPreferences');
            localStorage.removeItem('spanishFlashcardsProgress');
            
            // Reset to defaults
            this.userPreferences = {
                theme: 'dark',
                fontSize: 1.0,
                lastSelectedLevel: 1,
                lastSelectedMode: 'picture',
                showTutorial: true,
                autoPlayAudio: false,
                cardFlipDelay: 1000,
                preferredLanguage: 'es-ES',
                saveProgress: true,
                reducedMotion: false,
                highContrast: false,
                compactView: false
            };
            
            this.userProgress = {};
            this.currentLevel = 1;
            this.currentMode = 'picture';
            this.fontSize = 1.0;
            this.isDarkTheme = true;
            
            this.applyUserPreferences();
            this.initializeCards();
            this.displayFlashcard();
            this.updateProgressDisplay();
        }
    }
}

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SpanishFlashcardMVP();
});

// Export for global access
window.handleCardRating = (success) => window.app.handleCardRating(success);
window.exportProgress = () => window.app.exportProgress();
window.resetAllSettings = () => window.app.resetAllSettings();