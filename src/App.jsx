import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const calonPeserta = [
    {nama:'Ziyad',nilaiUjian: 60 },
    {nama:'Aisyah',nilaiUjian: 92 },
    {nama:'Fulan',nilaiUjian: 70 },
    {nama:'Khadijah', nilaiUjian: 88 },
    {nama:'Tariq',nilaiUjian: 85 },
];
 // Tugas 2 yang lolos
  const pesertaLolos = calonPeserta.filter(
    (peserta) => peserta.nilaiUjian >= 80
  );

  // Tugas 3 nama
  const NamaygLolos = pesertaLolos.map(
    (peserta) => peserta.nama
  );
  console.log(NamaygLolos);


  return (
    <div>
      <h1>tugas hari jumat</h1>
      <p>Daftar Peserta Lolos:</p>
      <ul>
        {NamaygLolos.map((nama, index) => (
          <li>{nama}</li>
        ))}
      </ul>
        {pesertaLolos.map((peserta, index) => (
          <li>{peserta.nama} - Nilai {peserta.nilaiUjian}</li>
        ))}


    </div>
  );

}

export default App
