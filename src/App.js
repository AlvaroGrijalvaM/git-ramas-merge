import './App.css';
import {romance} from './autores/romance';
import {fantasia} from './autores/fantasia';
import {sci_fi} from './autores/sci_fi';
import {historica} from './autores/historica';
import {terror} from './autores/terror';

function App() {  //Romance, fantasia, ciencia ficcion, historica, terror
  return (
    <div className="App">
      <header className="App-header">
        <h1>Recomendaciones de autores:</h1>
      </header>
      {romance && (<h1>Romance:</h1>)}
      {romance.map(autor => (
        <p>- {autor.nombre}</p>
      ))}

      {fantasia && (<h1>Fantasia:</h1>)}
      {fantasia.map(autor => (
        <p>- {autor.nombre}</p>
      ))}

      {sci_fi && (<h1>Ciencia ficcion:</h1>)}
      {sci_fi.map(autor => (
        <p>- {autor.nombre}</p>
      ))}

      {historica && (<h1>Novelas historicas:</h1>)}
      {historica.map(autor => (
        <p>- {autor.nombre}</p>
      ))}
      {terror && (<h1>Terror:</h1>)}
      {terror.map(autor => (
        <p>- {autor.nombre}</p>
      ))}
    </div>
  );
}

export default App;
