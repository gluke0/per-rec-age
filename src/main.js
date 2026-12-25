import { createApp } from 'vue'
import 'remixicon/fonts/remixicon.css';
import App from './App.vue'
createApp(App).mount('#app')

// a photo that fails to load leaves the clean glass box, not a broken-image icon
document.querySelectorAll('.recipe-img img').forEach(img =>{
    if (img.complete && img.naturalWidth === 0) img.style.display = 'none';
    img.addEventListener('error', () =>{ img.style.display = 'none'; });
});

// icon i for the info box
let infoNavDiv = document.querySelector('.info-nav');
let infoDiv = document.querySelector('.info-div');
let closeX = document.querySelector('.close-x');
let autoClose;

if (infoNavDiv && infoDiv && closeX){
infoNavDiv.addEventListener('click', function(){
    infoDiv.classList.toggle('hidden');

    clearTimeout(autoClose);

    if (!infoDiv.classList.contains('hidden')){
        autoClose = setTimeout(function(){
            infoDiv.classList.add('hidden');
        }, 15000);
    }
});

closeX.addEventListener('click', function(){
    clearTimeout(autoClose);

    if (!infoDiv.classList.contains('hidden')){
        infoDiv.classList.add('hidden');
    }
});

// close on outside click or Escape too
document.addEventListener('click', function(e){
    if (!infoDiv.classList.contains('hidden') && !e.target.closest('.info-div') && !e.target.closest('.info-nav')){
        clearTimeout(autoClose);
        infoDiv.classList.add('hidden');
    }
});

document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && !infoDiv.classList.contains('hidden')){
        clearTimeout(autoClose);
        infoDiv.classList.add('hidden');
    }
});
}

// open and close a recipe
document.querySelectorAll('.recipe-card').forEach(card =>{
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.open-recipe') && !e.target.closest('.share-btn')){
            card.classList.add('expand');
            card.querySelector('.open-recipe')?.setAttribute('aria-expanded', 'true');
            let arrowExpand = card.querySelector('.open-recipe i');
            if (arrowExpand) {
                arrowExpand.classList.remove('ri-arrow-down-wide-line');
                arrowExpand.classList.add('ri-arrow-up-wide-line');
            }
            card.querySelectorAll('.recipe-process, .cook-details').forEach(element =>{
                element.classList.remove('hidden');
            });
        }
    });

    // closing with arrows - prevent to close when copying text
    let openRecipeBtn = card.querySelector('.open-recipe');
    if (openRecipeBtn) openRecipeBtn.addEventListener('click', () =>{
        card.classList.toggle('expand');
        openRecipeBtn.setAttribute('aria-expanded', card.classList.contains('expand'));
        let arrowExpand = card.querySelector('.open-recipe i');
        if (arrowExpand){
            arrowExpand.classList.toggle('ri-arrow-down-wide-line');
            arrowExpand.classList.toggle('ri-arrow-up-wide-line');
        }
        card.querySelectorAll('.recipe-process, .cook-details').forEach(element =>{
            element.classList.toggle('hidden');
        });
    });
});

// share the recipe as an image
document.querySelectorAll('.share-btn').forEach(button =>{
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        if (button.dataset.capturing) return;
        const recipeCard = e.target.closest('.recipe-card');
        if (!recipeCard) return;
        button.dataset.capturing = 'true';

        // capture the whole recipe: expand collapsed cards temporarily
        const wasExpanded = recipeCard.classList.contains('expand');
        if (!wasExpanded) {
            recipeCard.classList.add('expand');
            recipeCard.querySelectorAll('.recipe-process, .cook-details').forEach(el => el.classList.remove('hidden'));
        }
        const hiddenDuringCapture = recipeCard.querySelectorAll('.share-btn, .open-recipe');
        hiddenDuringCapture.forEach(el => el.style.display = 'none');

        const title = (recipeCard.querySelector('.recipe-title h3')?.textContent || 'ricetta').trim();
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'ricetta';

        const capture = async () => {
            try {
                // lazy-loaded photo may still be in flight: wait for it, else the
                // shared image captures an empty image box
                const img = recipeCard.querySelector('.recipe-img img');
                const imgReady = (!img || img.complete)
                    ? Promise.resolve()
                    : new Promise(resolve => {
                        img.addEventListener('load', resolve, { once: true });
                        img.addEventListener('error', resolve, { once: true });
                      });
                // html2canvas is heavy: load it on first share tap, not upfront
                const [{ default: html2canvas }] = await Promise.all([
                    import('html2canvas'),
                    document.fonts.ready,
                    imgReady
                ]);
                const canvas = await html2canvas(recipeCard, { scale: 5, useCORS: true });
                canvas.toBlob(blob =>{
                    if (!blob) return;
                    const file = new File([blob], `${slug}.png`, { type: 'image/png' });
                    if (navigator.canShare && navigator.canShare({ files: [file] })) {
                        navigator.share({ files: [file], title }).catch(() =>{});
                    } else {
                        const link = document.createElement('a');
                        link.href = URL.createObjectURL(blob);
                        link.download = `${slug}.png`;
                        document.body.appendChild(link);
                        link.click();
                        link.remove();
                        setTimeout(() => URL.revokeObjectURL(link.href), 4000);
                    }
                }, 'image/png');
            } catch (error) {
                console.error('Error generating image:', error);
            } finally {
                delete button.dataset.capturing;
                hiddenDuringCapture.forEach(el => el.style.display = '');
                if (!wasExpanded) {
                    recipeCard.classList.remove('expand');
                    recipeCard.querySelectorAll('.recipe-process, .cook-details').forEach(el => el.classList.add('hidden'));
                }
            }
        };

        // let the expand animation finish so the capture is not mid-transition
        setTimeout(capture, wasExpanded ? 60 : 500);
    });
});