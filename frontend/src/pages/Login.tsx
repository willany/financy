import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-panel">
        <div className="auth-shell">
        <img src="/assets/Logo.svg" alt="Financy" className="auth-logo" />
        <div className="auth-card">
          <header className="auth-header">
            <h2>Fazer login</h2>
            <p className="muted">Entre na sua conta para continuar</p>
          </header>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="input-group">
              E-mail
              <div className="input-field">
                <img src="/assets/Icon/mail.svg" alt="" aria-hidden="true" />
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  placeholder="mail@exemplo.com"
                  required
                />
              </div>
            </label>
            <label className="input-group">
              Senha
              <div className="input-field">
                <img src="/assets/Icon/lock.svg" alt="" aria-hidden="true" />
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  type="password"
                  placeholder="Digite sua senha"
                  required
                />
                <button type="button" className="icon-button" aria-label="Mostrar senha">
                  <img src="/assets/Icon/eye-closed.svg" alt="" aria-hidden="true" />
                </button>
              </div>
            </label>
            <div className="auth-row">
              <label className="checkbox">
                <input type="checkbox" />
                Lembrar-me
              </label>
              <button type="button" className="link-button">Recuperar senha</button>
            </div>
            {error && <p className="error">{error}</p>}
            <button className="primary" type="submit" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>
          <div className="divider">
            <span>ou</span>
          </div>
          <p className="auth-muted">Ainda não tem uma conta?</p>
          <Link className="secondary-button" to="/register">
            <img src="/assets/Icon/user-round-plus.svg" alt="" aria-hidden="true" />
            Criar conta
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}
