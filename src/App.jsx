import React, { useState } from 'react';

export function App() {
  const [valor1, setValor1] = useState(0)
  const [valor2, setValor2] = useState(0)
  const [resultado, setResultado] = useState(0)

  function soma(e) {
    e.preventDefault();
    setResultado(valor1 + valor2);
  }


  return (
    <div>

      <form action="">
        <input type="number" id='valor-1 ' onChange={(e) => setValor1(e.target.valueAsNumber)} />
        <input type="number" id='valor-2 ' onChange={(e) => setValor2(e.target.valueAsNumber)} />
      </form>
      
      <button onClick={soma}>
        Ver soma
      </button> {resultado !== 0 &&  <p>{resultado}</p>}

    </div>
  );
}
