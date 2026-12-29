// Legenda box: toggle from the header, X, outside click or Escape,
// and auto-close after 15s
export function initInfoBox(){
    let infoNavDiv = document.querySelector('.info-nav');
    let infoDiv = document.querySelector('.info-div');
    let closeX = document.querySelector('.close-x');
    let autoClose;

    if (!infoNavDiv || !infoDiv || !closeX) return;

    function closeInfo(){
        clearTimeout(autoClose);
        infoDiv.classList.add('hidden');
    }

    infoNavDiv.addEventListener('click', function(){
        infoDiv.classList.toggle('hidden');

        clearTimeout(autoClose);

        if (!infoDiv.classList.contains('hidden')){
            autoClose = setTimeout(closeInfo, 15000);
        }
    });

    closeX.addEventListener('click', closeInfo);

    document.addEventListener('click', function(e){
        if (!infoDiv.classList.contains('hidden') && !e.target.closest('.info-div') && !e.target.closest('.info-nav')){
            closeInfo();
        }
    });

    document.addEventListener('keydown', function(e){
        if (e.key === 'Escape' && !infoDiv.classList.contains('hidden')){
            closeInfo();
        }
    });
}
