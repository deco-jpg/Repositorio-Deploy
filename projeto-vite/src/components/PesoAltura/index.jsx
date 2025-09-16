// projeto-vite\src\components\PesoAltura\index.jsx
import './style.css'

import { useState, useEffect } from 'react'


function AdicionarPeso () {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  // Função para calcular o IMC
  const calcularIMC = () => {
    // A altura já está em metros, então não precisamos dividir por 100
    const alturaEmMetros = parseFloat(altura); 
    const pesoEmKg = parseFloat(peso);

    if (pesoEmKg > 0 && alturaEmMetros > 0) {
      const imcCalculado = pesoEmKg / (alturaEmMetros * alturaEmMetros);
      setImc(imcCalculado.toFixed(2));

      // Atualiza a classificação
      setClassificacao(classificacaoIMC(imcCalculado));
    } else {
      setImc(null);
      setClassificacao('');
    }
  };

  // Função auxiliar: classificação do IMC
  const classificacaoIMC = (imc) => {
    if (imc < 18.5) {
      return 'Abaixo do peso';
    } else if (imc < 24.9) {
      return 'Peso normal';
    } else if (imc < 29.9) {
      return 'Sobrepeso';
    } else if (imc < 34.9) {
      return 'Obesidade grau 1';
    } else if (imc < 39.9) {
      return 'Obesidade grau 2';
    } else {
      return 'Obesidade grau 3';
    }
  };

  // Recalcula IMC automaticamente quando peso ou altura mudam
  useEffect(() => {
    if (peso && altura) {
      calcularIMC();
    }
  }, [peso, altura]);

  // Função para limpar os campos
  const limparCampos = () => {
    setPeso('');
    setAltura('');
    setImc(null);
    setClassificacao('');
  };

  return (
    <div className='container'>
      <h1>Calculadora de IMC</h1>

      <div className='input-group'>
        <label htmlFor='peso'>Peso (kg):</label>
        <input
          type='number'
          id='peso'
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
        />

        <label htmlFor='altura'>Altura (m):</label>
        <input
          type='number'
          id='altura'
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
        />

        <div className='buttons'>
          <button onClick={limparCampos}>Limpar</button>
        </div>

        {imc && (
          <div className='resultado'>
            <p>Seu IMC é: <strong>{imc}</strong></p>
            <p>Classificação: <strong>{classificacao}</strong></p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdicionarPeso;