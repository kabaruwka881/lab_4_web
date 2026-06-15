import './CSS/App.css';
import buildings from './data.js';
import Table from './components/Table.js';
import NewComponent from './components/newComponent.js';

function App() {
  return (
    <>
     <div>
      <Table data={buildings} pagination={true} amountRows={15} />
     </div>
    </>
    
  );
}

export default App;
