
const tours = [
    {
        id: 1,
        image: '/images/card tour photo-1.jpg',
        title: 'Путешествие в горы',
        price: 'от 80 000 ₽'
    },
    {
        id: 2,
        image: '/images/card tour photo-2.jpg',
        title: 'Путешествие в горы',
        price: 'от 80 000 ₽'
    },
    {
        id: 3,
        image: '/images/card tour photo-3.png',
        title: 'Путешествие в горы',
        price: 'от 80 000 ₽'
    },
    {
        id: 4,
        image: '/images/card tour photo-4.jpg',
        title: 'Путешествие в горы',
        price: 'от 80 000 ₽'
    },
    {
        id: 5,
        image: '/images/card tour photo-5.jpg',
        title: 'Путешествие в горы',
        price: 'от 80 000 ₽'
    },
    {
        id: 6,
        image: '/images/card tour photo-6.jpg',
        title: 'Путешествие в горы',
        price: 'от 80 000 ₽'
    }
];

function Tours() {
    return (
        <section className="tours" id="tours">
            <h2 style={{ fontSize: '50px' }}>
                Выбери свой тур
            </h2>

            <div className="atour">
                <a href="#" className="active">Популярные</a>
                <a href="#">Авторские</a>
                <a href="#">Походы</a>
                <a href="#">Сплавы</a>
                <a href="#">Велопрогулки</a>
            </div>

            <div className="tour-grid">
                {tours.map((tour) => (
                    <div className="tour-card" key={tour.id}>
                        <img src={tour.image} alt={tour.title} />

                        <div className="tour-info">
                            <h3>{tour.title}</h3>
                            <p>{tour.price}</p>
                        </div>

                        <a className="tour-link" href="#">
                            Подробнее →
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Tours;
