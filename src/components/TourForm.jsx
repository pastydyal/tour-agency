
function TourForm() {
    return (
        <section className="form-section" id="form">
            <h2 className="form-title">Собери свой тур</h2>

            <p className="form-subtitle">
                Идейные соображения высшего порядка,
                <br />
                а также рамки и место обучения кадров
            </p>

            <form className="tour-form">
                <div className="form-grid">
                    <div className="form-group">
                        <label>Имя</label>
                        <input type="text" placeholder="Введите Ваше имя" />
                    </div>

                    <div className="form-group">
                        <label>Направление</label>
                        <select defaultValue="">
                            <option value="" disabled>Куда хотите ехать</option>
                            <option>Горы</option>
                            <option>Море</option>
                            <option>Лес</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="example@mail.com" />
                    </div>

                    <div className="form-group">
                        <label>Телефон</label>
                        <input type="tel" placeholder="+7 (___) ___-__-__" />
                    </div>

                    <div className="form-group">
                        <label>Дата от</label>
                        <input type="text" placeholder="ДД.ММ.ГГГГ" />
                    </div>

                    <div className="form-group">
                        <label>Дата до</label>
                        <input type="text" placeholder="ДД.ММ.ГГГГ" />
                    </div>
                </div>

                <div className="form-group full">
                    <label>Комментарий</label>
                    <textarea />
                </div>

                <div className="radio-group">
                    <p>Вам есть 18 лет?</p>

                    <label>
                        <input type="radio" name="age" value="yes" />
                        Да
                    </label>

                    <label>
                        <input type="radio" name="age" value="no" />
                        Нет
                    </label>
                </div>

                <div className="checkbox-group">
                    <label>
                        <input type="checkbox" />
                        Нажимая кнопку, я принимаю условия
                        <span> Лицензионного договора</span>
                    </label>
                </div>

                <div className="form-buttons">
                    <button type="submit" className="btn-primary">
                        Найти тур
                    </button>

                    <button type="reset" className="btn-secondary">
                        Сбросить
                    </button>
                </div>
            </form>
        </section>
    );
}

export default TourForm;
