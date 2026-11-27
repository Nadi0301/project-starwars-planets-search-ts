import React from 'react';
import './App.css';
import Table from './components/Table';
import PlanetsProvider from './components/Context/planets.provider';

function App() {
  return (
    <>
      Hello, App!
      <PlanetsProvider>
        <Table />
      </PlanetsProvider>
    </>
  );
}

export default App;
