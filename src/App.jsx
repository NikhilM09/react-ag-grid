import Dashboard from './components/Dashboard';
import { AgGridProvider } from 'ag-grid-react';
import { AllCommunityModule } from 'ag-grid-community';
import './App.css';

const modules = [AllCommunityModule];

function App() {
  return (
    <AgGridProvider modules={modules}>
      <div className="app-container">
        <Dashboard />
      </div>
    </AgGridProvider>
  );
}

export default App;
