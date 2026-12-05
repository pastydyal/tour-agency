
const photos = [
    'travel photo-1.jpg',
    'travel photo-2.jpg',
    'travel photo-3.jpg',
    'travel photo-4.jpg',
    'travel photo-5.jpg',
    'travel photo-6.jpg',
    'travel photo-7.jpg',
    'travel photo-8.png',
    'travel photo-9.jpg',
    'travel photo-10.jpg',
    'travel photo-11.jpg',
    'travel photo-12.jpg',
    'travel photo-13.jpg'
];

function Gallery() {
    return (
        <section className="gallery">
            <h2>Фотографии путешествий</h2>

            <p className="gallery-subtitle">
                Идейные соображения высшего порядка,
                а также рамки и место обучения кадров
            </p>

            <div className="gallery-grid">
                {photos.map((photo, index) => (
                    <img
                        key={photo}
                        src={`/images/${photo}`}
                        alt={`Путешествие ${index + 1}`}
                        className={index >= 4 && index <= 8 ? 'small' : ''}
                    />
                ))}
            </div>
        </section>
    );
}

export default Gallery;
