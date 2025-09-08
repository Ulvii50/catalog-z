document.addEventListener('DOMContentLoaded', () => {

    const photosContainer = document.querySelector('.photos-container');


    fetch('./js/data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            displayPhotos(data.images);
        })
        .catch(error => {
            console.error("Məlumatları yükləmək mümkün olmadı:", error);
            photosContainer.innerHTML = "<p>Şəkillər yüklənərkən xəta baş verdi.</p>";
        });


    function displayPhotos(images) {
        photosContainer.innerHTML = '';

        images.forEach(image => {
            const photoItem = document.createElement('div');
            photoItem.classList.add('photo-item');

            const img = document.createElement('img');
            img.src = image.url;
            img.alt = image.name;

            const overlay = document.createElement('div');
            overlay.classList.add('overlay');
            overlay.textContent = image.name;

            const photoInfo = document.createElement('div');
            photoInfo.classList.add('photo-info');

            const dateSpan = document.createElement('span');
            dateSpan.textContent = image.date;

            const viewsSpan = document.createElement('span');
            viewsSpan.textContent = image.views;

            photoInfo.appendChild(dateSpan);
            photoInfo.appendChild(viewsSpan);

            photoItem.appendChild(img);
            photoItem.appendChild(overlay);
            photoItem.appendChild(photoInfo);

            photosContainer.appendChild(photoItem);
        });
    }
});