import { useState } from "react";
import { browserSessionPersistence, setPersistence, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";

export default function AdminLogin() {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (pending) return;
        const form = new FormData(event.currentTarget);
        setError(false);
        setPending(true);
        try {
            await setPersistence(auth, browserSessionPersistence);
            await signInWithEmailAndPassword(auth, form.get("email").trim(), form.get("password"));
        } catch {
            setError(true);
        } finally {
            setPending(false);
        }
    }

    return (
        <div className="admin-login">
            <form className="admin-login__form" onSubmit={handleSubmit}>
                <h2 className="admin-login__title">Вход в админ-панель</h2>
                <label htmlFor="admin-email">Электронная почта</label>
                <input className="admin-login__input" type="email" name="email"
                    id="admin-email" autoComplete="username" required />
                <label htmlFor="admin-password">Пароль</label>
                <input className="admin-login__input" type="password" name="password"
                    id="admin-password" autoComplete="current-password" required />
                {error && <p className="admin-login__error" role="alert">Не удалось войти. Проверьте данные и соединение.</p>}
                <button type="submit" className="admin-login__btn" disabled={pending}>
                    {pending ? "Входим…" : "Войти"}
                </button>
            </form>
        </div>
    );
}
