
const stories = [
    {
        id: 1,
        image: '/images/story photo-1.jpg',
        title: 'Автостопом в Стамбул',
        description: 'Идейные соображения высшего порядка, а также рамки и место обучения кадров обеспечивает широкому кругу (специалистов) участие в формировании новых предложений:',
        features: ['вкусная еда', 'дешевый транспорт', 'красивый город']
    },
    {
        id: 2,
        image: '/images/image 46.png',
        title: 'Автостопом в Стамбул',
        description: 'Идейные соображения высшего порядка, а также рамки и место обучения кадров обеспечивает широкому кругу (специалистов) участие в формировании новых предложений:'
    },
    {
        id: 3,
        image: '/images/story photo-3.jpg',
        title: 'Автостопом в Стамбул',
        description: 'Идейные соображения высшего порядка, а также рамки и место обучения кадров обеспечивает широкому кругу участие в формировании новых предложений.'
    }
];

function Stories() {
    return (
        <section className="stories" id="stories">
            <h2>Истории путешествий</h2>

            <p className="story-subtitle">
                Идейные соображения высшего порядка,
                <br />
                а также рамки и место обучения кадров
            </p>

            <div className="story-grid">
                {stories.map((story) => (
                    <div className="story" key={story.id}>
                    <img src={story.image} alt={story.title} />

                    <div className="story-content">
                        <h3>{story.title}</h3>
                        <p>{story.description}</p>

                        {story.features && (
                            <ul>
                                {story.features.map((feature) => (
                                    <li key={feature}>{feature}</li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <a href="#" className="story-more">
                        Подробнее →
                    </a>

                    <div className="story-social">
                        <a href="#">telegram</a>
                        <a href="#">facebook</a>
                        <a href="#">YouTube</a>
                    </div>
                </div>
                ))}
            </div>
        </section>
    );
}

export default Stories;
