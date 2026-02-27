import { useState, useEffect, useRef } from 'react';

export const LoginForm = () => {

  const campos = [
    { name: 'matricula', placeholder: 'Matrícula', type: 'text' },
    { name: 'nombre', placeholder: 'Nombre', type: 'text' },
    { name: 'apellidos', placeholder: 'Apellidos', type: 'text' },
    { name: 'edad', placeholder: 'Edad', type: 'number' },
    { name: 'universidad', placeholder: 'Universidad', type: 'text' },
    { name: 'carrera', placeholder: 'Carrera', type: 'text' },
  ];

  const initialState = campos.reduce((acc, campo) => {
    acc[campo.name] = '';
    return acc;
  }, {});

  const [formState, setFormState] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  const primerCampoRef = useRef();

  // useEffect - Focus automático al cargar la página
  useEffect(() => {
    primerCampoRef.current.focus();
  }, []);

  // useEffect - Mostrar en consola cada vez que se envía
  useEffect(() => {
    if (submitted) {
      console.log(`Envío #${submitCount}:`, formState);
    }
  }, [submitCount]);

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setSubmitCount((prev) => prev + 1);
  };

  const onReset = () => {
    setFormState(initialState);
    setSubmitted(false);
    primerCampoRef.current.focus();
  };

  return (
    <div style={{ maxWidth: '450px', margin: '40px auto', textAlign: 'center' }}>
      <h1>Lab 3 - Formulario tipo Login</h1>
      <hr />

      <form onSubmit={onSubmit}>
        {campos.map((campo, index) => (
          <div key={campo.name} style={{ marginBottom: '8px' }}>
            <input
              ref={index === 0 ? primerCampoRef : null}
              type={campo.type}
              placeholder={campo.placeholder}
              name={campo.name}
              value={formState[campo.name]}
              onChange={onInputChange}
              style={{ width: '100%', padding: '6px' }}
            />
          </div>
        ))}

        <button type="submit" style={{ marginRight: '10px' }}>Enviar</button>
        <button type="button" onClick={onReset}>Limpiar</button>
      </form>

      {submitted && (
        <>
          <hr />
          <h3>Datos enviados (envío #{submitCount}):</h3>
          {campos.map((campo) => (
            <p key={campo.name}>
              <b>{campo.placeholder}:</b> {formState[campo.name] || '(vacío)'}
            </p>
          ))}
        </>
      )}
    </div>
  );
};
