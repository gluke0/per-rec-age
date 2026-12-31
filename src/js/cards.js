// Open and close a recipe card: click (or Enter/Space) opens, the ✕ in the
// top-right corner closes.
// syncChrome=false for the share capture's temporary expand: the ✕ is hidden
// then, and aria state must stay as the user left it.
export function setCardExpanded(card, expanded, syncChrome = true){
    card.classList.toggle('expand', expanded);
    card.querySelectorAll('.recipe-process, .cook-details').forEach(element =>{
        element.classList.toggle('hidden', !expanded);
    });
    if (syncChrome) card.setAttribute('aria-expanded', expanded);
}

export function initCards(){
    // a photo that fails to load leaves the clean glass box, not a broken-image icon
    document.querySelectorAll('.recipe-img img').forEach(img =>{
        if (img.complete && img.naturalWidth === 0) img.style.display = 'none';
        img.addEventListener('error', () =>{ img.style.display = 'none'; });
    });

    document.querySelectorAll('.recipe-card').forEach(card =>{
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-expanded', 'false');

        // shrink button in the card's top-right corner, shown while expanded
        let closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'close-card-btn';
        closeBtn.setAttribute('aria-label', 'Chiudi la ricetta');
        closeBtn.innerHTML = '<i class="ri-close-line" aria-hidden="true"></i>';
        closeBtn.addEventListener('click', (e) =>{
            e.stopPropagation();
            setCardExpanded(card, false);
            card.focus();
        });
        card.appendChild(closeBtn);

        card.addEventListener('click', (e) => {
            if (!e.target.closest('.share-btn') && !e.target.closest('.close-card-btn')){
                setCardExpanded(card, true);
            }
        });

        card.addEventListener('keydown', (e) => {
            if (e.target !== card) return;
            if (e.key === 'Enter' || e.key === ' '){
                e.preventDefault();
                const expand = !card.classList.contains('expand');
                if (expand){
                    document.querySelectorAll('.recipe-card.expand').forEach(other =>{
                        if (other !== card) setCardExpanded(other, false);
                    });
                }
                setCardExpanded(card, expand);
            }
        });
    });

    // clicking outside an expanded card closes it (Escape too)
    document.addEventListener('click', (e) =>{
        if (window.getSelection()?.toString()) return;
        if (e.target.closest('.site-header, .inputsearch')) return;
        document.querySelectorAll('.recipe-card.expand').forEach(card =>{
            if (!card.contains(e.target)) setCardExpanded(card, false);
        });
    });
    document.addEventListener('keydown', (e) =>{
        if (e.key !== 'Escape') return;
        document.querySelectorAll('.recipe-card.expand').forEach(card =>{
            setCardExpanded(card, false);
            if (card.contains(document.activeElement)) card.focus();
        });
    });
}
