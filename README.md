# Spanish Vocabulary Flashcard MVP

A single-page, single-file web application for Spanish vocabulary learning using Pimsleur-style spaced repetition with Fibonacci intervals. Built with pico.css and Nord color themes. **ALL USER SETTINGS ARE PERSISTED BETWEEN SESSIONS**.

## 🚀 Features

### Core Learning Features
- **Pimsleur Levels 1-3**: 30 carefully curated Spanish vocabulary words (10 per level)
- **Dual Challenge Modes**:
  - **Picture Mode**: See images → recall Spanish vocabulary word
  - **Word Mode**: See Spanish word → recall English meaning
- **Spaced Repetition System**: Fibonacci-based delayed recall intervals (1, 1, 2, 3, 5, 8, 13, 21, 34, 55 minutes)
- **Answer Reveal**: Click or press spacebar to flip card and reveal answer

### 🎯 **NEW: Complete User Settings Persistence**
All user preferences are automatically saved and restored between browser sessions:

#### **Automatically Persisted Settings:**
- **Theme**: Dark/Light mode preference
- **Font Size**: Custom text size (0.8x to 1.5x)
- **Last Selected Level**: Remembers which Pimsleur level you were using
- **Last Selected Mode**: Remembers picture vs word challenge mode
- **Audio Preferences**: Auto-play settings and preferred language
- **Accessibility Settings**: Reduced motion, high contrast preferences
- **UI Preferences**: Compact view, card flip delay settings
- **Progress Data**: Learning progress, mastery levels, review schedules

#### **Visual Feedback:**
- "All settings auto-saved ✨" confirmation messages
- Settings panel to view all persisted preferences
- Status indicators showing persistence activity

### User Experience
- **Dark/Light Themes**: Nord color palette with toggle functionality
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Keyboard Shortcuts**: 
  - `Space`/`Enter`: Flip card
  - `1`/`←`: Mark as difficult
  - `2`/`→`: Mark as easy
  - `Esc`: Clear search
  - `Ctrl+T`: Toggle theme
- **Touch/Swipe Support**: Swipe left (difficult) or right (easy) on mobile
- **Audio Pronunciation**: Built-in Spanish pronunciation using Web Speech API

### Progress Tracking
- **Real-time Statistics**: Total words, mastered, learning, and due for review
- **Progress Visualization**: Animated progress bar showing overall learning progress
- **Persistent Storage**: Progress saved locally using localStorage
- **Export Functionality**: Download progress data as JSON

### Visual Design
- **Pico.css Framework**: Clean, modern UI components
- **Nord Color Scheme**: Professional light and dark themes
- **Custom Images**: Generated placeholder images with color-coded themes
- **Freepik Integration**: Ready for real image fetching from Freepik

## 📁 Project Structure

```
spanish-vocab-mvp/
├── spanish-vocab-mvp.html          # Main HTML application
├── spanish-vocab-mvp.css           # Extracted custom styles  
├── spanish-vocab-mvp-data.js       # Vocabulary database (30 words)
├── spanish-vocab-mvp-app.js        # Application logic and persistence system
├── test_server.py                  # Development HTTP server
└── README.md                       # This documentation
```

### File Organization
- **Clean Separation**: CSS, JavaScript, and data are in separate files
- **Modular Design**: Easy to maintain and extend
- **CDN Dependencies**: Pico.css loaded from CDN, custom styles in separate file

## 🎯 Vocabulary Content

### Level 1: Basic Greetings & Essentials (10 words)
- Greetings: hola, adiós, gracias, por favor, sí, no
- Time greetings: buenos días, buenas noches, lo siento, de nada

### Level 2: Numbers & Colors (10 words)
- Numbers: uno, dos, tres, cinco
- Colors: rojo, azul, verde, amarillo, negro, blanco

### Level 3: Family & Food (10 words)
- Family: familia, padre, madre, hijo, hija
- Food: comida, agua, pan, café, manzana

## 🛠️ Technical Implementation

### Architecture
- **Vanilla JavaScript**: No frameworks, lightweight and fast
- **Modular Design**: Separate files for CSS, data, logic, and presentation
- **Progressive Enhancement**: Works without JavaScript for basic functionality

### Persistence System
The application implements a comprehensive settings persistence system:

```javascript
// Automatically persists all user preferences
loadUserPreferences() {
    const savedPrefs = localStorage.getItem('spanishFlashcardsUserPreferences');
    if (savedPrefs) {
        this.userPreferences = { ...this.userPreferences, ...JSON.parse(savedPrefs) };
    }
    this.applyUserPreferences();
}

saveUserPreferences() {
    this.userPreferences.theme = this.isDarkTheme ? 'dark' : 'light';
    this.userPreferences.fontSize = this.fontSize;
    localStorage.setItem('spanishFlashcardsUserPreferences', JSON.stringify(this.userPreferences));
}
```

#### **Persisted Preference Categories:**
1. **Visual Preferences**:
   - Theme selection (dark/light)
   - Font size scaling
   - High contrast mode
   - Reduced motion settings

2. **Learning Preferences**:
   - Last selected Pimsleur level
   - Challenge mode preference (picture/word)
   - Auto-play audio settings
   - Card flip delay timing

3. **Accessibility**:
   - Reduced motion preference
   - High contrast mode
   - Preferred audio language
   - UI compact view

4. **Progress Data**:
   - Learning mastery levels
   - Review schedules
   - Success/failure statistics
   - Last review timestamps

### Key Classes
- `SpanishFlashcardMVP`: Main application class with persistence
- `UserPreferences`: Manages all persisted settings
- `ProgressManager`: Handles learning progress with persistence
- `ImageLoader`: Handles Freepik image fetching and caching

### Image System
- **Freepik Integration**: Ready for real image fetching using figure > a > img selectors
- **Fallback System**: Generated placeholder images when external images fail
- **Caching**: Local storage for performance optimization

### Spaced Repetition Algorithm
```javascript
// Fibonacci intervals in minutes
const fibonacciIntervals = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55];

// Difficulty progression with persistence
const updateWordProgress = (wordId, success) => {
    if (success) {
        progress.level = Math.min(progress.level + 1, maxLevel);
        progress.nextReview = now + (intervals[progress.level] * 60 * 1000);
    } else {
        progress.level = Math.max(0, progress.level - 1);
        progress.nextReview = now + (intervals[0] * 60 * 1000);
    }
    
    // Automatically persist progress
    this.saveProgress();
};
```

## 🎨 Design System

### Nord Color Palette
```css
/* Dark Theme (Default) */
--nord-4: #2E3440 (Background)
--nord-9: #88C0D0 (Primary)
--nord-8: #8FBCBB (Secondary)
--nord-5: #3B4252 (Card background)
--nord-6: #434C5E (Borders)

/* Light Theme */
--nord-0: #ECEFF4 (Background)
--nord-11: #5E81AC (Primary)
--nord-10: #81A1C1 (Secondary)
--nord-1: #D8DEE9 (Card background)
--nord-2: #E5E9F0 (Borders)
```

### Typography
- **Primary Font**: Segoe UI (system font stack)
- **Font Sizes**: Variable with A+/A- controls (0.8x to 1.5x)
- **Weight Hierarchy**: 400 (normal), 600 (semibold), 700 (bold)

## 🚀 Getting Started

### Option 1: Using Live Server (Recommended)
1. Open VS Code
2. Install "Live Server" extension
3. Right-click on `spanish-vocab-mvp.html`
4. Select "Open with Live Server"

### Option 2: Using Python HTTP Server
```bash
# Navigate to project directory
cd /path/to/spanish-vocab-mvp

# Start Python HTTP server
python3 test_server.py

# Open browser to http://localhost:8000/spanish-vocab-mvp.html
```

### Option 3: Direct File Access
Simply open `spanish-vocab-mvp.html` in your web browser (note: some features may be limited due to CORS restrictions).

## 🎯 Usage Instructions

1. **Select Pimsleur Level**: Choose Level 1, 2, or 3
2. **Choose Challenge Mode**: 
   - Picture Mode: Study images to recall Spanish words
   - Word Mode: Study Spanish words to recall meanings
3. **Start Practice**: Click "Start Practice" to begin
4. **Study Cards**: 
   - Click flashcard or press spacebar to reveal answer
   - Rate difficulty using buttons or keyboard (1/2 or arrow keys)
5. **Monitor Progress**: Track learning statistics in the dashboard
6. **Customize**: Adjust font size, switch themes, search vocabulary
7. **View Settings**: Click "Settings" to see all your persisted preferences

### **Persistence Features:**
- **Automatic Saving**: All changes are saved immediately
- **Session Restoration**: Settings and progress restored when you return
- **Visual Feedback**: Confirmation messages when settings are saved
- **Settings Panel**: View and understand all persisted data

## 🔧 Development

### Adding New Vocabulary
Edit `spanish-vocab-mvp-data.js` to add words:
```javascript
{
    spanish: 'nueva palabra',
    english: 'new word',
    phonetic: 'nway-vah PAH-lah-brah',
    partOfSpeech: 'noun',
    gender: 'feminine',
    examples: {
        spanish: 'Esta es una nueva palabra.',
        english: 'This is a new word.'
    },
    freepikSearch: 'search-term-for-images'
}
```

### Customizing Themes
Modify CSS variables in `spanish-vocab-mvp.css`:
```css
[data-theme="custom"] {
    --primary: #your-color;
    --secondary: #your-color;
    --background: #your-color;
    /* ... */
}
```

### Extending Persistence
Add new persistent preferences in `spanish-vocab-mvp-app.js`:
```javascript
// Add to userPreferences object
this.userPreferences = {
    // ... existing preferences
    yourNewPreference: defaultValue
};

// Update in saveUserPreferences()
this.userPreferences.yourNewPreference = this.getCurrentValue();

// Apply in applyUserPreferences()
this.applyYourNewPreference();
```

### Extending Image System
The `ImageLoader` class in `spanish-vocab-mvp-app.js` includes:
- Freepik API integration (ready for implementation)
- Image caching system
- Fallback generation
- Error handling

## 📱 Browser Compatibility

- **Chrome/Edge**: Full feature support with localStorage
- **Firefox**: Full feature support with localStorage  
- **Safari**: Full feature support (iOS 10+) with localStorage
- **Mobile**: Touch-optimized with swipe gestures
- **Storage**: Uses localStorage for persistence (5MB+ typical limit)

## 🔮 Future Enhancements

1. **Real Freepik Integration**: Implement actual image fetching from Freepik
2. **Audio System**: Enhanced pronunciation with native speaker audio
3. **Additional Levels**: Expand to Pimsleur levels 4-5
4. **User Accounts**: Cloud synchronization across devices
5. **Analytics**: Detailed learning analytics and insights
6. **Social Features**: Share progress and compete with friends
7. **Advanced Persistence**: Import/export settings, backup/restore

## 🐛 Known Issues

- **Image Loading**: Currently uses placeholder images (real Freepik integration needed)
- **Audio**: Browser-dependent Spanish voice selection
- **CORS**: Some features may be limited when opened directly as file
- **Storage**: localStorage may be limited on some private browsing modes

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **Pimsleur Method**: For the spaced repetition learning methodology
- **Pico.css**: For the lightweight CSS framework
- **Nord Colors**: For the beautiful color palette
- **Spanish Learners**: For the inspiration to create effective learning tools

---

**Built with ❤️ for Spanish language learners everywhere**

### 🗄️ **Data Persistence Summary**
The application uses localStorage to persist:
- **10+ user preferences** (theme, font size, mode, etc.)
- **Complete learning progress** for all 30 vocabulary words
- **Review schedules** and mastery levels
- **Session state** (last level, mode, etc.)
- **All settings persist between browser sessions automatically**

**No data is lost when closing/reopening the browser!**