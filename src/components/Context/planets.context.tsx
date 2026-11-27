import React, { createContext, useContext } from 'react';

export type Planet = {
  name: string;
  rotation_period: string;
  orbital_period: string;
  diameter: string;
  climate: string;
  gravity: string;
  terrain: string;
  surface_water: string;
  population: string;
  films: string[];
  created: string;
  edited: string;
  url: string;
};

export type NumericFilters = {
  selectedColumn: string;
  selectedComparison: string;
  value: number ;
};
export type AppliedFilter = {
  column: keyof Planet;
  comparison: 'maior que' | 'menor que' | 'igual a';
  value: number | '';
};
type ContextType = {
  filterByNumericValues: AppliedFilter[];
  setFilterByNumericValues:React.Dispatch<React.SetStateAction<AppliedFilter[]>>;
  planets: Planet[];
  setPlanets: React.Dispatch<React.SetStateAction<Planet[]>>;
  planetBkp: Planet[];
  setPlanetBkp:React.Dispatch<React.SetStateAction<Planet[]>>;
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
  numericFilters: NumericFilters;
  setNumericFilters: React.Dispatch<React.SetStateAction<NumericFilters>>;
  coluna:string[];
  setColuna:React.Dispatch<React.SetStateAction<string[]>>;
};

const PlanetsContext = createContext({} as ContextType);
export const usePlanetsContext = () => {
  const context = useContext(PlanetsContext);
  if (!context) {
    throw new Error('usePlanetsContext must be used within a PlanetsProvider');
  }
  return context;
};
export default PlanetsContext;
