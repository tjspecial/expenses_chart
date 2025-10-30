import './App.css';
import Expenses from './components/expenses.jsx';
import Spending from './components/spending.jsx';
import Results from './components/results.jsx';

function App() {
  

  return (
    <>
      <Expenses />

      <div class="spending-results-container">
        <Spending />

        <Results />
      </div>
    </>
  )
}

export default App
