import { useState } from "react";

  function Calculadora() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);

  function sumar() {
    setResultado(Number(num1) + Number(num2));
  }

  function restar(){
    setResultado(Number(num1) - Number(num2));
  }

  function multiplicar(){
    setResultado(Number(num1) * Number(num2));
  }


  function dividir(){
    if (Number(num2) === 0) {
      setResultado('error: no se puede dividir entre 0');
    } else {
      setResultado(Number(num1) / Number(num2));
    }
  }

  function limpiar(){
    setNum1('');
    setNum2('');
    setResultado(null);
  }

  return (
    <div>
      <h2>Calculadora</h2>
      
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      
      <button onClick={sumar}>Sumar</button>
      <button onClick={restar}>Restar</button>
      <button onClick={multiplicar}>Multiplicar</button>
      <button onClick={dividir}>Dividir</button>
      <button onClick={limpiar}>Limpiar</button>


      
      {resultado !== null && (
        <p>Resultado: {resultado}</p>
      )}

    </div>
  );
}

function Componentes(props){
  return (
    <div>
      <p> Estado: {props.texto}</p>
      <button onClick={props.alHacerclick}>Cambiar estado</button>
    </div>
  );
}

export default function App(){

const [mensaje, setMensaje] = useState('Inactivo');

function actualizarMensaje(){
  setMensaje('Activo');
}

return (
  <div>
    <Calculadora />
    <hr />
    <h2> Proyecto </h2>
    <Componentes
    texto = {mensaje}
    alHacerclick = {actualizarMensaje}
    />
  </div>
)

}

