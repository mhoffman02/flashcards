/**
 * Spanish Vocabulary MVP Database
 * 30 words: 10 words each for Pimsleur levels 1-3
 * Freepik image integration for picture challenges
 * All configuration controlled through this file only
 */

// Prevent duplicate declarations
if (typeof window.SpanishVocabMVP === 'undefined') {
    
    const vocabularyMVP = {
        // Level descriptions for dynamic UI population
        levelDescriptions: {
            1: 'Basic Greetings',
            2: 'Numbers & Colors', 
            3: 'Family & Food'
        },
        1: [
            // Pimsleur Level 1: Basic Greetings & Essentials (10 words)
            {
                spanish: 'hola',
                english: 'hello',
                phonetic: 'OH-lah',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Hola, ¿cómo estás?',
                    english: 'Hello, how are you?'
                },
                freepikSearch: 'hola'
            },
            {
                spanish: 'adiós',
                english: 'goodbye',
                phonetic: 'ah-DYOHS',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Adiós, nos vemos mañana.',
                    english: 'Goodbye, see you tomorrow.'
                },
                freepikSearch: 'adiós'
            },
            {
                spanish: 'gracias',
                english: 'thank you',
                phonetic: 'GRAH-syahs',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Muchas gracias por tu ayuda.',
                    english: 'Thank you very much for your help.'
                },
                freepikSearch: 'gracias'
            },
            {
                spanish: 'por favor',
                english: 'please',
                phonetic: 'por fah-VOR',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Por favor, pásame la sal.',
                    english: 'Please pass me the salt.'
                },
                freepikSearch: 'por favor'
            },
            {
                spanish: 'sí',
                english: 'yes',
                phonetic: 'see',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Sí, me gusta el café.',
                    english: 'Yes, I like coffee.'
                },
                freepikSearch: 'sí'
            },
            {
                spanish: 'no',
                english: 'no',
                phonetic: 'noh',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'No, no quiero agua.',
                    english: 'No, I don\'t want water.'
                },
                freepikSearch: 'no'
            },
            {
                spanish: 'buenos días',
                english: 'good morning',
                phonetic: 'BWAY-nohs DEE-ahs',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Buenos días, ¿cómo has dormido?',
                    english: 'Good morning, how did you sleep?'
                },
                freepikSearch: 'buenos días'
            },
            {
                spanish: 'buenas noches',
                english: 'good night',
                phonetic: 'BWAY-nahs NO-chehs',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Buenas noches, que descanses.',
                    english: 'Good night, rest well.'
                },
                freepikSearch: 'buenas noches'
            },
            {
                spanish: 'lo siento',
                english: 'I\'m sorry',
                phonetic: 'loh see-EHN-toh',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'Lo siento, llegué tarde.',
                    english: 'I\'m sorry, I arrived late.'
                },
                freepikSearch: 'lo siento'
            },
            {
                spanish: 'de nada',
                english: 'you\'re welcome',
                phonetic: 'deh NAH-dah',
                partOfSpeech: 'interjection',
                gender: null,
                examples: {
                    spanish: 'De nada, siempre a tu disposición.',
                    english: 'You\'re welcome, always at your service.'
                },
                freepikSearch: 'de nada'
            }
        ],
        
        2: [
            // Pimsleur Level 2: Numbers & Colors (10 words)
            {
                spanish: 'uno',
                english: 'one',
                phonetic: 'OO-noh',
                partOfSpeech: 'number',
                gender: 'masculine',
                examples: {
                    spanish: 'Tengo uno hermano.',
                    english: 'I have one brother.'
                },
                freepikSearch: 'uno'
            },
            {
                spanish: 'dos',
                english: 'two',
                phonetic: 'dohs',
                partOfSpeech: 'number',
                gender: 'masculine',
                examples: {
                    spanish: 'Compré dos libros.',
                    english: 'I bought two books.'
                },
                freepikSearch: 'dos'
            },
            {
                spanish: 'tres',
                english: 'three',
                phonetic: 'trehs',
                partOfSpeech: 'number',
                gender: 'masculine',
                examples: {
                    spanish: 'Hay tres gatos en el jardín.',
                    english: 'There are three cats in the garden.'
                },
                freepikSearch: 'tres'
            },
            {
                spanish: 'rojo',
                english: 'red',
                phonetic: 'ROH-hoh',
                partOfSpeech: 'adjective',
                gender: 'masculine',
                examples: {
                    spanish: 'Me gusta la camisa roja.',
                    english: 'I like the red shirt.'
                },
                freepikSearch: 'rojo'
            },
            {
                spanish: 'azul',
                english: 'blue',
                phonetic: 'ah-SOOL',
                partOfSpeech: 'adjective',
                gender: 'masculine',
                examples: {
                    spanish: 'El cielo es azul hoy.',
                    english: 'The sky is blue today.'
                },
                freepikSearch: 'azul'
            },
            {
                spanish: 'verde',
                english: 'green',
                phonetic: 'VEHR-deh',
                partOfSpeech: 'adjective',
                gender: 'masculine',
                examples: {
                    spanish: 'Me encanta el verde de las plantas.',
                    english: 'I love the green of the plants.'
                },
                freepikSearch: 'verde'
            },
            {
                spanish: 'amarillo',
                english: 'yellow',
                phonetic: 'ah-mah-REE-yoh',
                partOfSpeech: 'adjective',
                gender: 'masculine',
                examples: {
                    spanish: 'El sol es amarillo y brillante.',
                    english: 'The sun is yellow and bright.'
                },
                freepikSearch: 'amarillo'
            },
            {
                spanish: 'negro',
                english: 'black',
                phonetic: 'NEH-groh',
                partOfSpeech: 'adjective',
                gender: 'masculine',
                examples: {
                    spanish: 'Llevaba una chaqueta negra.',
                    english: 'He was wearing a black jacket.'
                },
                freepikSearch: 'negro'
            },
            {
                spanish: 'blanco',
                english: 'white',
                phonetic: 'BLAHN-koh',
                partOfSpeech: 'adjective',
                gender: 'masculine',
                examples: {
                    spanish: 'La nieve es blanca y fría.',
                    english: 'The snow is white and cold.'
                },
                freepikSearch: 'blanco'
            },
            {
                spanish: 'cinco',
                english: 'five',
                phonetic: 'SEEN-koh',
                partOfSpeech: 'number',
                gender: 'masculine',
                examples: {
                    spanish: 'Me quedan cinco dólares.',
                    english: 'I have five dollars left.'
                },
                freepikSearch: 'cinco'
            }
        ],
        
        3: [
            // Pimsleur Level 3: Family & Food (10 words)
            {
                spanish: 'familia',
                english: 'family',
                phonetic: 'fah-MEE-lee-ah',
                partOfSpeech: 'noun',
                gender: 'feminine',
                examples: {
                    spanish: 'Mi familia es muy unida.',
                    english: 'My family is very close-knit.'
                },
                freepikSearch: 'familia'
            },
            {
                spanish: 'padre',
                english: 'father',
                phonetic: 'PAH-dreh',
                partOfSpeech: 'noun',
                gender: 'masculine',
                examples: {
                    spanish: 'Mi padre trabaja mucho.',
                    english: 'My father works a lot.'
                },
                freepikSearch: 'padre'
            },
            {
                spanish: 'madre',
                english: 'mother',
                phonetic: 'MAH-dreh',
                partOfSpeech: 'noun',
                gender: 'feminine',
                examples: {
                    spanish: 'Mi madre cocina muy bien.',
                    english: 'My mother cooks very well.'
                },
                freepikSearch: 'madre'
            },
            {
                spanish: 'hijo',
                english: 'son',
                phonetic: 'EE-hoh',
                partOfSpeech: 'noun',
                gender: 'masculine',
                examples: {
                    spanish: 'Mi hijo tiene cinco años.',
                    english: 'My son is five years old.'
                },
                freepikSearch: 'hijo'
            },
            {
                spanish: 'hija',
                english: 'daughter',
                phonetic: 'EE-hah',
                partOfSpeech: 'noun',
                gender: 'feminine',
                examples: {
                    spanish: 'Mi hija estudia medicina.',
                    english: 'My daughter studies medicine.'
                },
                freepikSearch: 'hija'
            },
            {
                spanish: 'comida',
                english: 'food',
                phonetic: 'koh-MEE-dah',
                partOfSpeech: 'noun',
                gender: 'feminine',
                examples: {
                    spanish: 'La comida está deliciosa.',
                    english: 'The food is delicious.'
                },
                freepikSearch: 'comida'
            },
            {
                spanish: 'agua',
                english: 'water',
                phonetic: 'AH-gwah',
                partOfSpeech: 'noun',
                gender: 'feminine',
                examples: {
                    spanish: 'Necesito un vaso de agua.',
                    english: 'I need a glass of water.'
                },
                freepikSearch: 'agua'
            },
            {
                spanish: 'pan',
                english: 'bread',
                phonetic: 'pahn',
                partOfSpeech: 'noun',
                gender: 'masculine',
                examples: {
                    spanish: 'Me gusta el pan con mantequilla.',
                    english: 'I like bread with butter.'
                },
                freepikSearch: 'pan'
            },
            {
                spanish: 'café',
                english: 'coffee',
                phonetic: 'kah-FEH',
                partOfSpeech: 'noun',
                gender: 'masculine',
                examples: {
                    spanish: 'Tomo café todas las mañanas.',
                    english: 'I drink coffee every morning.'
                },
                freepikSearch: 'café'
            },
            {
                spanish: 'manzana',
                english: 'apple',
                phonetic: 'mahn-SAH-nah',
                partOfSpeech: 'noun',
                gender: 'feminine',
                examples: {
                    spanish: 'Como una manzana cada día.',
                    english: 'I eat an apple every day.'
                },
                freepikSearch: 'manzana'
            }
        ]
    };
    
    // Make vocabulary available globally with duplicate protection
    window.SpanishVocabMVP = {
        vocabulary: vocabularyMVP,
        initialized: true,
        loadTime: Date.now(),
        config: {
            language: 'Spanish',
            totalLevels: 3,
            wordsPerLevel: 10,
            fibonacciIntervals: [1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
        }
    };
    
    // Also make vocabularyMVP available for backwards compatibility
    window.vocabularyMVP = vocabularyMVP;
}

// Export for Node.js environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.SpanishVocabMVP.vocabulary;
}