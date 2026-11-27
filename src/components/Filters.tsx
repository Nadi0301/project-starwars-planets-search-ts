import React, { useEffect } from 'react';
import { AppliedFilter,
  NumericFilters, usePlanetsContext } from './Context/planets.context';

function TableFilters() {
  const colunasIniciais = ['population',
    'orbital_period', 'diameter', 'rotation_period', 'surface_water'];
  const { numericFilters, setNumericFilters,
    planets, setPlanets,
    planetBkp,
    filterByNumericValues,
    setFilterByNumericValues,
    coluna, setColuna } = usePlanetsContext();
  const { selectedColumn, selectedComparison, value } = numericFilters;
  const removeAllFilters = () => {
    setFilterByNumericValues([]);
    setPlanets(planetBkp);
    setColuna([...colunasIniciais]);
  };
  const removeFilter = (column:string) => {
    const newFilters = filterByNumericValues
      .filter((filter:AppliedFilter) => filter.column !== column);
    setColuna([...coluna, column]);
    let filteredPlanet = [...planetBkp];
    newFilters.forEach((actFilter: AppliedFilter) => {
      filteredPlanet = filteredPlanet.filter((planet) => {
        switch (actFilter.comparison) {
          case 'maior que':
            return planet[actFilter.column] > actFilter.value;
          case 'menor que':
            return planet[actFilter.column] < actFilter.value;
          default:
            return planet[actFilter.column] === actFilter.value;
        }
      });
    });
    setFilterByNumericValues(newFilters);
    setPlanets(filteredPlanet);
  };
  const handleFilter = () => {
    let filteredPlanets = planets;
    setFilterByNumericValues([...filterByNumericValues,
      {
        column: selectedColumn,
        comparison: selectedComparison,
        value,
      }]);

    setColuna(coluna.filter((colum: string) => colum !== selectedColumn));
    // if (selectedColumn && selectedComparison && value !== '') {
    switch (selectedComparison) {
      case 'maior que':
        filteredPlanets = planets.filter((planet) => {
          return Number(planet[selectedColumn]) > Number(value);
        });
        console.log(filteredPlanets);
        setPlanets(filteredPlanets);
        break;
      case 'menor que':
        filteredPlanets = planets.filter((planet) => {
          return Number(planet[selectedColumn]) < Number(value);
        });
        console.log(filteredPlanets);
        setPlanets(filteredPlanets);
        break;
      case 'igual a':
        filteredPlanets = planets.filter((planet) => {
          return Number(planet[selectedColumn]) === Number(value);
        });
        setPlanets(filteredPlanets);
        break;
      default:
        break;
    }
    // }
  };
  useEffect(() => {
    setNumericFilters({
      selectedColumn: coluna.length > 0 ? coluna[0] : '',
      selectedComparison,
      value,

    });
  }, [coluna]);

  return (
    <div>
      <select
        data-testid="column-filter"
        value={ numericFilters.selectedColumn }
        onChange={ (e) => setNumericFilters((prevFilters) => ({
          ...prevFilters,
          selectedColumn: e.target.value as keyof typeof planets[0],
        })) }
      >
        {coluna.map(
          (colum: string) => <option value={ colum } key={ colum }>{ colum }</option>,
        )}

      </select>
      <select
        data-testid="comparison-filter"
        value={ numericFilters.selectedComparison }
        onChange={ (e) => setNumericFilters((prevFilters) => ({
          ...prevFilters,
          selectedComparison: e.target.value as NumericFilters['selectedComparison'],
        })) }
      >
        <option value="maior que">maior que</option>
        <option value="menor que">menor que</option>
        <option value="igual a">igual a</option>
      </select>
      <input
        type="text"
        data-testid="value-filter"
        value={ numericFilters.value }
        onChange={ (e) => setNumericFilters((prevFilters) => ({
          ...prevFilters,
          value: Number(e.target.value),
        })) }
      />

      <button type="button" data-testid="button-filter" onClick={ handleFilter }>
        Filter
      </button>
      <button
        type="button"
        data-testid="button-remove-filters"
        onClick={ removeAllFilters }
      >
        Remove Filter
      </button>
      <div>
        {filterByNumericValues.map((filter:AppliedFilter) => (
          <div data-testid="filter" key={ filter.column }>
            {filter.column}
            <button
              type="button"
              onClick={
              () => removeFilter(filter.column)
            }
            >
              x
            </button>
          </div>

        ))}
      </div>
    </div>
  );
}

export default TableFilters;
