import { setCardExpanded } from './cards.js';
import { normalizeText } from './text.js';

// Share the recipe as an image
let lastShareAt = 0;
export function initShare(){
    document.querySelectorAll('.share-btn').forEach(button =>{
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            if (button.dataset.capturing) return;
            if (Date.now() - lastShareAt < 3000) return;
            lastShareAt = Date.now();
            const recipeCard = e.target.closest('.recipe-card');
            if (!recipeCard) return;
            button.dataset.capturing = 'true';

            // capture the whole recipe: expand collapsed cards temporarily
            const wasExpanded = recipeCard.classList.contains('expand');
            if (!wasExpanded) setCardExpanded(recipeCard, true, false);
            recipeCard.classList.add('capturing');
            const hiddenDuringCapture = recipeCard.querySelectorAll('.share-btn, .close-card-btn');
            hiddenDuringCapture.forEach(el => el.style.display = 'none');

            const title = (recipeCard.querySelector('.recipe-title h3')?.textContent || 'ricetta').trim();
            const slug = normalizeText(title).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'ricetta';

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
                    const dark = document.documentElement.dataset.theme === 'dark';
                    const canvas = await html2canvas(recipeCard, {
                        scale: 3, useCORS: true,
                        backgroundColor: dark ? '#101013' : '#f6f0e3',
                        // html2canvas can't render backdrop-filter glass: it
                        // flattens it into gray slabs. Restyle the clone into
                        // a clean solid card instead.
                        onclone: (doc) => {
                            const style = doc.createElement('style');
                            style.textContent = `
                              .recipe-card { width:560px !important; background:${dark ? '#101013' : '#f6f0e3'} !important;
                                border:none !important;
                                box-shadow:none !important; backdrop-filter:none !important; }
                              .recipe-card::before, .recipe-card::after,
                              .recipe-img::after, .recipe-info-details span::after {
                                content:none !important; display:none !important;
                                background:none !important; opacity:0 !important; }
                              .recipe-img { background:transparent !important; border:none !important; box-shadow:none !important; }
                              .separator { background:${dark ? 'rgba(255,255,255,.12)' : 'rgba(35,26,17,.12)'} !important; }
                              .recipe-img { aspect-ratio:auto !important; height:460px !important; }
                              .recipe-info-details span { box-shadow:none !important; backdrop-filter:none !important; border:none !important; }
                              .recipe-img img { width:100% !important; height:100% !important; object-fit:cover !important; transform:scale(1) !important; }
                              .leg-m { background:#a03d28 !important; }
                              .leg-f { background:#2e6b80 !important; }
                              .leg-veg { background:#7d9c2e !important; }
                              .leg-v { background:#4c7a45 !important; }
                              .leg-af { background:#c07f24 !important; }
                            `;
                            doc.head.appendChild(style);
                        },
                    });
                    canvas.toBlob(blob =>{
                        if (!blob) return;
                        const download = () => {
                            const link = document.createElement('a');
                            link.href = URL.createObjectURL(blob);
                            link.download = `${slug}.jpg`;
                            document.body.appendChild(link);
                            link.click();
                            link.remove();
                            setTimeout(() => URL.revokeObjectURL(link.href), 4000);
                        };
                        const file = new File([blob], `${slug}.jpg`, { type: 'image/jpeg' });
                        if (navigator.canShare && navigator.canShare({ files: [file] })) {
                            // capture is async, so the tap's user-activation may
                            // have expired: share() then rejects — fall back to
                            // a download instead of doing nothing. AbortError
                            // means the user closed the sheet: respect that.
                            navigator.share({ files: [file] }).catch(err =>{
                                if (err?.name === 'NotAllowedError') download();
                            });
                        } else {
                            download();
                        }
                    }, 'image/jpeg', 0.88);
                } catch (error) {
                    console.error('Error generating image:', error);
                } finally {
                    delete button.dataset.capturing;
                    recipeCard.classList.remove('capturing');
                    hiddenDuringCapture.forEach(el => el.style.display = '');
                    if (!wasExpanded) setCardExpanded(recipeCard, false, false);
                }
            };

            // let the expand animation finish so the capture is not mid-transition
            setTimeout(capture, wasExpanded ? 60 : 500);
        });
    });
}
