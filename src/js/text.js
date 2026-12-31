// Lowercase + strip accents, for search matching and file slugs.
export function normalizeText(str){
    return (str || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}
