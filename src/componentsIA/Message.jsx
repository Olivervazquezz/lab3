import { useEffect, useState } from 'react';

export const Message = () => {

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const onMouseMove = ({ x, y }) => {
      setCoords({ x, y });
    };

    const onClick = () => {
      setClicks((prev) => prev + 1);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <>
      <h3>Usuario ya existe</h3>
      <p>Posición del mouse: x={coords.x}, y={coords.y}</p>
      <p>Clicks totales: {clicks}</p>
    </>
  );
};
