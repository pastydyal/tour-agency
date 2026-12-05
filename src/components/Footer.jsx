
function Footer() {
    return (
        <footer className="footer">
            <p className="footer-text">
                Наши социальные сети
            </p>

            <div className="footer-social">
                <a href="#" aria-label="Telegram">
                    <svg viewBox="0 0 24 24">
                        <path d="M22 2 2.8 9.5c-1.3.5-1.3 1.2-.2 1.5l4.9 1.5 1.9 6c.2.7.1 1 .8 1 .5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.5.3 1.7-.8L23.5 3c.3-1.3-.5-1.8-1.5-1zM8.5 12.2 19.7 5c.6-.4 1.1-.2.7.2l-9.2 8.3-.4 4.1-2.3-5.4z" />
                    </svg>
                    telegram
                </a>

                <a href="#" aria-label="Facebook">
                    <svg viewBox="0 0 24 24">
                        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z" />
                    </svg>
                    facebook
                </a>

                <a href="#" aria-label="VK">
                    <svg viewBox="0 0 24 24">
                        <path d="M12.7 16.8c-5.2 0-8.2-3.6-8.3-9.6h2.7c.1 4.4 2 6.3 3.5 6.7V7.2h2.6v3.8c1.5-.2 3-2 3.5-3.8h2.6c-.4 2.2-2.1 4-3.3 4.8 1.2.6 3.1 2.2 3.8 4.8h-2.9c-.5-1.8-1.8-3.2-3.7-3.5v3.5h-.5z" />
                    </svg>
                    vkontakte
                </a>
            </div>
        </footer>
    );
}

export default Footer;
