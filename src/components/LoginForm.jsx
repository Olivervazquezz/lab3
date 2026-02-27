import { useState, useEffect, useRef } from 'react';

export const LoginForm = () => {

  const [formState, setFormState] = useState({
    matricula: '',
    nombre: '',
    apellidos: '',
    edad: '',
    universidad: '',
    carrera: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const matriculaRef = useRef();

  // useEffect - Focus en el primer input al cargar
  useEffect(() => {
    matriculaRef.current.focus();
  }, []);

  // useEffect - Efecto cuando se envía el formulario
  useEffect(() => {
    if (submitted) {
      console.log('Formulario enviado:', formState);
    }
  }, [submitted, formState]);

  const { matricula, nombre, apellidos, edad, universidad, carrera } = formState;

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setFormState({ ...formState, [name]: value });
    setSubmitted(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h1>Lab 3 - Formulario tipo Login</h1>
      <hr />

      <form onSubmit={onSubmit}>
        <input
          ref={matriculaRef}
          type="text"
          placeholder="Matrícula"
          name="matricula"
          value={matricula}
          onChange={onInputChange}
        /><br />
        <input
          type="text"
          placeholder="Nombre"
          name="nombre"
          value={nombre}
          onChange={onInputChange}
        /><br />
        <input
          type="text"
          placeholder="Apellidos"
          name="apellidos"
          value={apellidos}
          onChange={onInputChange}
        /><br />
        <input
          type="text"
          placeholder="Edad"
          name="edad"
          value={edad}
          onChange={onInputChange}
        /><br />
        <input
          type="text"
          placeholder="Universidad"
          name="universidad"
          value={universidad}
          onChange={onInputChange}
        /><br />
        <input
          type="text"
          placeholder="Carrera"
          name="carrera"
          value={carrera}
          onChange={onInputChange}
        /><br />

        <button type="submit">Enviar</button>
      </form>

      {submitted && (
        <>
          <hr />
          <h3>Datos enviados:</h3>
          <p><b>Matrícula:</b> {matricula}</p>
          <p><b>Nombre:</b> {nombre}</p>
          <p><b>Apellidos:</b> {apellidos}</p>
          <p><b>Edad:</b> {edad}</p>
          <p><b>Universidad:</b> {universidad}</p>
          <p><b>Carrera:</b> {carrera}</p>
        </>
      )}
    </div>
  );
};
