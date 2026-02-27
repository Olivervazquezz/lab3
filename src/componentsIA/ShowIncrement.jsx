import React from 'react';

export const ShowIncrement = React.memo(({ increment }) => {

  console.log('ShowIncrement se renderizó');

  return (
    <>
      <button onClick={() => increment()}>
        Incrementar
      </button>
      <p><i>Este componente usa React.memo para evitar renders innecesarios</i></p>
    </>
  );
});
