// Open and close a recipe card.
// syncChrome=false for the share capture's temporary expand: the arrow bar is
// hidden then, so its icon and aria state must stay as the user left them.
export function setCardExpanded(card, expanded, syncChrome = true){
    card.classList.toggle('expand', expanded);
    card.querySelectorAll('.recipe-process, .cook-details').forEach(element =>{
        element.classList.toggle('hidden', !expanded);
    });
    if (syncChrome){
        card.querySelector('.open-recipe')?.setAttribute('aria-expanded', expanded);
        let arrowExpand = card.querySelector('.open-recipe i');
        if (arrowExpand){
            arrowExpand.classList.toggle('ri-arrow-down-wide-line', !expanded);
            arrowExpand.classList.toggle('ri-arrow-up-wide-line', expanded);
        }
    }
}

export function initCards(){
    // a photo that fails to load leaves the clean glass box, not a broken-image icon
    document.querySelectorAll('.recipe-img img').forEach(img =>{
        if (img.complete && img.naturalWidth === 0) img.style.display = 'none';
        img.addEventListener('error', () =>{ img.style.display = 'none'; });
    });

    document.querySelectorAll('.recipe-card').forEach(card =>{
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.open-recipe') && !e.target.closest('.share-btn')){
                setCardExpanded(card, true);
            }
        });

        // closing with arrows - prevent to close when copying text
        let openRecipeBtn = card.querySelector('.open-recipe');
        if (openRecipeBtn) openRecipeBtn.addEventListener('click', () =>{
            setCardExpanded(card, !card.classList.contains('expand'));
        });
    });
}
