import { useEffect, useState } from 'react';
import { Message } from './Message';

export const SimpleForm = () => {

  const [formState, setFormState] = useState({
    username: 'strider',
    email: 'fernando@google.com',
  });

  const [touched, setTouched] = useState({});

  const { username, email } = formState;

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  useEffect(() => {
    console.log('Componente SimpleForm montado');
    return () => console.log('Componente SimpleForm desmontado');
  }, []);

  useEffect(() => {
    if (Object.keys(touched).length > 0) {
      console.log('Campos modificados:', Object.keys(touched).join(', '));
    }
  }, [formState]);

  useEffect(() => {
    if (touched.email) {
      console.log('Email actualizado a:', email);
    }
  }, [email]);

  return (
    <>
      <h1>Formulario Simple</h1>
      <hr />
      <div style={{ marginBottom: '8px' }}>
        <label>Username: </label>
        <input
          type="text"
          placeholder="Username"
          name="username"
          value={username}
          onChange={onInputChange}
        />
      </div>
      <div style={{ marginBottom: '8px' }}>
        <label>Email: </label>
        <input
          type="email"
          placeholder="jorge@gmail.com"
          name="email"
          value={email}
          onChange={onInputChange}
        />
      </div>
      {username === 'strider2' && <Message />}
    </>
  );
};
