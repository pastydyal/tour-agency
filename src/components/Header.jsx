
function Header() {
    return (
        <header className="hero">
            <nav className="nav">
                <div className="logo">
                    <b>YourTour</b>
                </div>

                <div className="navbut">
                    <a href="#tours">Туры</a>
                    <a href="#form">Создать тур</a>
                    <a href="#reviews">Отзывы</a>
                    <a href="#stories">Истории</a>
                </div>

                <div className="phone">
                    +7 999 999 99 99
                </div>
            </nav>

            <div className="hero-content">
                <h1>Идеальные путешествия существуют</h1>

                <p>
                    Идейные соображения высшего порядка,
                    а также рамки и место обучения кадров
                </p>

                <button>Найти тур</button>
            </div>
        </header>
    );
}

export default Header;
