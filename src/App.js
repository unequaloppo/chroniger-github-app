import './App.css';

function App() {
  return (
    <div className='container'>
      
      <h1>Enjoy some Beethoven</h1>
      <img src="1595270314_beethoven.jpg" alt="Beethovan" />
      <audio controls autoPlay loop>
        <source src="beethoven-symphony-3-eroica-funeral-march-2nd-mov-remix-7401.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

export default App;
