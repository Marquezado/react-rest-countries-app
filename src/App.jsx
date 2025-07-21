import { useState, useEffect } from 'react'
import CountryCard from './components/CountryCard.jsx';
import './App.css'

function App() {

  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags,region,cca3')
      .then((res) => res.json())
      .then((data) => {setCountries(data)})
      .catch((error) => console.error('Error al obtener países:', error));
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase()));


  return (
    <div className='App'>
      <h1>Paises del Mundo</h1>
      <input
        type="text"
        placeholder='Buscar Pais...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className='countries-container'>
        {filteredCountries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  )
}

export default App
