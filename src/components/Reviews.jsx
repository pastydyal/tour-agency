
const reviews = [
    {
        id: 1,
        text: `Идейные соображения высшего порядка, а также рамки и место обучения кадров обеспечивает широкому кругу (специалистов) участие в формировании новых предложений. Идейные соображения высшего порядка, а также начало повседневной работы по формированию позиции позволяет оценить значение модели развития.`,
        author: 'Мария',
        tour: 'Тур: Вдали от дома',
        photo: '/images/review photo-1.jpg'
    },
    {
        id: 2,
        text: `Равным образом постоянный количественный рост и сфера нашей активности играет важную роль в формировании системы обучения кадров, соответствует насущным потребностям. Значимость этих проблем настолько очевидна, что дальнейшее развитие различных форм деятельности обеспечивает широкому кругу (специалистов) участие в формировании новых предложений. Повседневная практика показывает, что реализация намеченных плановых заданий в значительной степени обуславливает создание модели развития.`,
        author: 'Павел',
        tour: 'Тур: Путешествие в горы',
        photo: '/images/review photo-2.jpg'
    }
];

function Reviews() {
    return (
        <section className="reviews" id="reviews">
            <h2>Отзывы наших путешественников</h2>

            <div className="review-grid">
                {reviews.map((review) => (
                    <div className="review-text" key={review.id}>
                        <p>{review.text}</p>

                        <div className="review-bottom">
                            <div className="review-author">
                                <div className="author-name">
                                    {review.author}
                                </div>

                                <div className="author-tour">
                                    {review.tour}
                                </div>
                            </div>

                            <img
                                className="author-photo"
                                src={review.photo}
                                alt={review.author}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Reviews;
