import { useRef } from 'react';

export const Focus = () => {

  const nombreRef = useRef();
  const apellidoRef = useRef();
  const edadRef = useRef();
  const comentariosRef = useRef();

  const refs = [
    { ref: nombreRef, label: 'Nombre' },
    { ref: apellidoRef, label: 'Apellido' },
    { ref: edadRef, label: 'Edad' },
    { ref: comentariosRef, label: 'Comentarios' },
  ];

  const focusOn = (ref) => {
    ref.current.select();
  };

  return (
    <>
      <h1>Pantalla Focus</h1>
      <hr />
      <input ref={nombreRef} type="text" placeholder="Nombre" /><br />
      <input ref={apellidoRef} type="text" placeholder="Apellido" /><br />
      <input ref={edadRef} type="text" placeholder="Edad" /><br />
      <input ref={comentariosRef} type="text" placeholder="Comentarios" /><br />
      <br />
      {refs.map((item) => (
        <button key={item.label} onClick={() => focusOn(item.ref)} style={{ marginRight: '5px' }}>
          Focus {item.label}
        </button>
      ))}
    </>
  );
};
