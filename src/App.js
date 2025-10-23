import './App.css';
import TodosFetcher from './components/useFetch';
import EventListenersDemo from './components/UseEventListener';

function App() {
  return (
    <div className="App">
      <EventListenersDemo />
      <TodosFetcher />
    </div>
  );
}

export default App;
