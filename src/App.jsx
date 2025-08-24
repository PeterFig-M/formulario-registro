import { useMemo, useState } from "react";


function DismissibleAlert({ variant = "success", title, children, onClose }) {
  return (
    <div className={`alert alert-${variant} alert-dismissible fade show`} role="alert">
      {title && <strong className="me-1">{title}</strong>}
      <span>{children}</span>
      <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
    </div>
  );
}

export default function App() {

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({ nombre: false, email: false, password: false });


  const [loading, setLoading] = useState(false);
  const [exitoUsuario, setExitoUsuario] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Validaciones
  const v = useMemo(() => {
    const nombreOk = nombre.trim().length >= 3;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const pwLen = password.length >= 6;
    const pwUpper = /[A-Z]/.test(password);
    const pwDigit = /\d/.test(password);
    const passwordOk = pwLen && pwUpper && pwDigit;

    return {
      nombreOk, emailOk, passwordOk,
      details: { pwLen, pwUpper, pwDigit },
      allOk: nombreOk && emailOk && passwordOk
    };
  }, [nombre, email, password]);

  const handleBlur = (f) => () => setTouched((t) => ({ ...t, [f]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ nombre: true, email: true, password: true });
    setSubmitError(""); setExitoUsuario("");

    if (!v.allOk) return;

    try {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 900));
      setExitoUsuario(nombre.trim());
      // reset
      setNombre(""); setEmail(""); setPassword("");
      setTouched({ nombre: false, email: false, password: false });
    } catch {
      setSubmitError("No se pudo completar el registro. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

      <div className="auth-container">
        <div className="auth-card p-4 p-sm-5">



          {exitoUsuario && (
            <DismissibleAlert variant="success" title="Registro exitoso" onClose={() => setExitoUsuario("")}>
              ¡Bienvenido, <b>{exitoUsuario}</b>Tu cuenta ha sido creada
            </DismissibleAlert>
          )}
          {submitError && (
            <DismissibleAlert variant="danger" title="Ups…" onClose={() => setSubmitError("")}>
              {submitError}
            </DismissibleAlert>
          )}

          <div className="text-center mb-4">
            <div className="small text-dim mb-1">Crea tu cuenta</div>
            <h1 className="display-6 auth-title">Registro</h1>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-4">
              <label htmlFor="nombre" className="form-label text-dim">Nombre</label>
              <input
                id="nombre" type="text" placeholder="Miguelito"
                className={`form-control form-control-underlined ${
                  touched.nombre ? (v.nombreOk ? "is-valid" : "is-invalid") : ""}`}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                onBlur={handleBlur("nombre")}
                autoComplete="username"
              />
              {touched.nombre && !v.nombreOk && (
                <div className="invalid-feedback">El nombre debe tener al menos 3 caracteres.</div>
              )}
            </div>


            <div className="mb-4">
              <label htmlFor="email" className="form-label text-dim">Correo</label>
              <input
                id="email" type="email" placeholder="miguel@hotmail.com"
                className={`form-control form-control-underlined ${
                  touched.email ? (v.emailOk ? "is-valid" : "is-invalid") : ""}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={handleBlur("email")}
                autoComplete="email"
              />
              {touched.email && !v.emailOk && (
                <div className="invalid-feedback">Ingresa un correo válido (ejemplo usuario@gmail.com).</div>
              )}
            </div>




            <div className="mb-2">
              <label htmlFor="password" className="form-label text-dim">Contraseña</label>
              <input
                id="password" type="password" placeholder="••••••"
                className={`form-control form-control-underlined ${
                  touched.password ? (v.passwordOk ? "is-valid" : "is-invalid") : ""}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={handleBlur("password")}
                autoComplete="new-password"
              />
              {touched.password && !v.passwordOk && (
                <div className="invalid-feedback">La contraseña no cumple con los requisitos.</div>
              )}
            </div>

            <div className="small text-dim mb-3">
              <span className={v.details.pwLen ? "text-success" : ""}>• 6+ caracteres</span>{" "}
              <span className={v.details.pwUpper ? "text-success" : ""}>• 1 mayúscula</span>{" "}
              <span className={v.details.pwDigit ? "text-success" : ""}>• 1 número</span>
            </div>


            <button type="submit" className="btn btn-emerald w-100 py-2 mb-3"
                    disabled={!v.allOk || loading}>
              {loading ? "CREATING…" : "Registrate"}
            </button>



            <div className="d-flex justify-content-between align-items-center small">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="remember" />
                <label className="form-check-label text-dim" htmlFor="remember">
                  Recuerdame
                </label>
              </div>
              <a className="link-muted" href="#">olvidaste la contraseña?</a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
