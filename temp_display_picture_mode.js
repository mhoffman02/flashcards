    async displayPictureMode(card) {
        // Store the current card for later use
        this._currentDisplayedCard = card;
        
        // Clear both layers completely
        this.elements.flashcardContent.innerHTML = '';
        this.elements.flashcardBackContent.innerHTML = '';
        
        // Add instruction to front content
        const instruction = document.createElement('p');
        instruction.style.color = 'var(--muted)';
        instruction.style.fontSize = '1.2rem';
        instruction.style.marginBottom = '20px';
        instruction.textContent = 'Look at the image and think of the Spanish word';
        this.elements.flashcardContent.appendChild(instruction);
        
        // Move and show images container
        const imagesContainer = this.elements.imagesContainer;
        if (imagesContainer) {
            // Move to front layer if needed
            if (imagesContainer.parentElement !== this.elements.flashcardFrontLayer) {
                this.elements.flashcardFrontLayer.appendChild(imagesContainer);
            }
            imagesContainer.style.display = 'grid';
            
            // Ensure Spanish word is not visible on front
            const spanishWord = imagesContainer.querySelector('.spanish-word');
            if (spanishWord) {
                spanishWord.remove();
            }
        }
        
        // Reset card to front view
        this.elements.flashcard.classList.remove('showing-back');
        this.isShowingBack = false;
        
        // Fetch and display image
        try {
            const images = await this.fetchFreepikImages(card.freepikSearch, 1);
            const vocabularyImage = document.getElementById('vocabularyImage1');
            
            if (vocabularyImage && images.length > 0) {
                vocabularyImage.src = images[0].src;
                vocabularyImage.alt = images[0].alt;
                vocabularyImage.style.display = 'block';
                
                // Hide loading placeholder and show image
                const imageWrapper = vocabularyImage.closest('.image-wrapper');
                const placeholder = imageWrapper.querySelector('.image-placeholder');
                const errorDiv = imageWrapper.querySelector('.image-error');
                
                if (placeholder) placeholder.style.display = 'none';
                if (errorDiv) errorDiv.style.display = 'none';
                
                vocabularyImage.onerror = () => {
                    vocabularyImage.style.display = 'none';
                    if (errorDiv) errorDiv.style.display = 'flex';
                };
            }
        } catch (error) {
            console.error('Error loading image:', error);
            const imageWrapper = document.querySelector('.image-wrapper');
            if (imageWrapper) {
                imageWrapper.innerHTML = '<div class="image-error">Failed to load image</div>';
            }
        }
    }