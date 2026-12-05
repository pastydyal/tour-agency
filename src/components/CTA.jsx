
function CTA() {
    return (
        <section className="cta">
            <img
                src="/images/footer photo.jpg"
                alt="Путешествие"
                className="cta-image"
            />

            <div className="cta-content">
                <h2>Пора в путешествие вместе с нами!</h2>

                <p className="cta-text">
                    Напиши на почту и узнай подробности на{" "}
                    <a href="mailto:yourtour@gmail.com">
                        yourtour@gmail.com
                    </a>
                </p>
            </div>
        </section>
    );
}

export default CTA;
