import React, { useEffect, useState } from 'react';
import PlanetsContext, { AppliedFilter, Planet } from './planets.context';
import useFetch from '../../hooks/use-fetch';
import fetchPlanets from '../../Api/api';

type PlanetsProviderProps = {
  children: React.ReactNode;
};

function PlanetsProvider({ children }: PlanetsProviderProps) {
  const { data, isLoading } = useFetch(fetchPlanets); // Usando o hook useFetch com a função fetchPlanets
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [planetBkp, setPlanetBkp] = useState<Planet[]>([]);
  const [filter, setFilter] = useState('');
  const [numericFilters, setNumericFilters] = useState({
    selectedColumn: 'population',
    selectedComparison: 'maior que',
    value: 0,
  });
  const [filterByNumericValues, setFilterByNumericValues] = useState<AppliedFilter[]>([]);
  const [coluna, setColuna] = useState(['population',
    'orbital_period', 'diameter', 'rotation_period', 'surface_water']);

  useEffect(() => {
    setPlanets(data);
    setPlanetBkp(data);
  }, [data]);
  return (
    <PlanetsContext.Provider
      value={ {
        planets,
        setPlanets,
        filter,
        planetBkp,
        setPlanetBkp,
        setFilter,
        numericFilters,
        setNumericFilters,
        filterByNumericValues,
        setFilterByNumericValues,
        coluna,
        setColuna,
      } }
    >
      {isLoading ? <p>Loading...</p> : children}
    </PlanetsContext.Provider>
  );
}

export default PlanetsProvider;
