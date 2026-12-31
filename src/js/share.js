import { setCardExpanded } from './cards.js';

// Share the recipe as an image
export function initShare(){
    document.querySelectorAll('.share-btn').forEach(button =>{
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            if (button.dataset.capturing) return;
            const recipeCard = e.target.closest('.recipe-card');
            if (!recipeCard) return;
            button.dataset.capturing = 'true';

            // capture the whole recipe: expand collapsed cards temporarily
            const wasExpanded = recipeCard.classList.contains('expand');
            if (!wasExpanded) setCardExpanded(recipeCard, true, false);
            const hiddenDuringCapture = recipeCard.querySelectorAll('.share-btn, .close-card-btn');
            hiddenDuringCapture.forEach(el => el.style.display = 'none');

            const title = (recipeCard.querySelector('.recipe-title h3')?.textContent || 'ricetta').trim();
            const slug = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'ricetta';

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
                            setTimeout(resolve, 3000);
                          });
                    // html2canvas is heavy: load it on first share tap, not upfront
                    const [{ default: html2canvas }] = await Promise.all([
                        import('html2canvas'),
                        document.fonts.ready,
                        imgReady
                    ]);
                    const canvas = await html2canvas(recipeCard, { scale: 3, useCORS: true, backgroundColor: document.documentElement.dataset.theme === 'dark' ? '#101013' : '#f6f0e3' });
                    canvas.toBlob(blob =>{
                        if (!blob) return;
                        const file = new File([blob], `${slug}.jpg`, { type: 'image/jpeg' });
                        if (navigator.canShare && navigator.canShare({ files: [file] })) {
                            navigator.share({ files: [file], title }).catch(() =>{});
                        } else {
                            const link = document.createElement('a');
                            link.href = URL.createObjectURL(blob);
                            link.download = `${slug}.jpg`;
                            document.body.appendChild(link);
                            link.click();
                            link.remove();
                            setTimeout(() => URL.revokeObjectURL(link.href), 4000);
                        }
                    }, 'image/jpeg', 0.88);
                } catch (error) {
                    console.error('Error generating image:', error);
                } finally {
                    delete button.dataset.capturing;
                    hiddenDuringCapture.forEach(el => el.style.display = '');
                    if (!wasExpanded) setCardExpanded(recipeCard, false, false);
                }
            };

            // let the expand animation finish so the capture is not mid-transition
            setTimeout(capture, wasExpanded ? 60 : 500);
        });
    });
}
