import React from 'react';
import { usePlanetsContext } from './Context/planets.context';
import TableFilters from './Filters';

function Table() {
  const { planets, filter, setFilter } = usePlanetsContext();

  const filteredPlanets = planets?.filter((crrPlanets) => crrPlanets
    .name.toLowerCase().includes(filter.toLowerCase()));
  console.log(planets);

  return (
    <div>
      <input
        type="text"
        placeholder="Procure o planeta pelo nome"
        data-testid="name-filter"
        value={ filter }
        onChange={ (e) => setFilter(e.target.value) }
      />
      <TableFilters />
      <h2>Star Wars Planets</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Rotation Period</th>
            <th>Orbital Period</th>
            <th>Diameter</th>
            <th>Climate</th>
            <th>Gravity</th>
            <th>Terrain</th>
            <th>Surface Water</th>
            <th>Population</th>
            <th>Films</th>
            <th>Created</th>
            <th>Edited</th>
            <th>URL</th>
          </tr>
        </thead>
        <tbody>
          {filteredPlanets?.map((planet, index) => (
            <tr key={ index }>
              <td>{planet.name}</td>
              <td>{planet.rotation_period}</td>
              <td>{planet.orbital_period}</td>
              <td>{planet.diameter}</td>
              <td>{planet.climate}</td>
              <td>{planet.gravity}</td>
              <td>{planet.terrain}</td>
              <td>{planet.surface_water}</td>
              <td>{planet.population}</td>
              <td>{planet.films.join(', ')}</td>
              <td>{planet.created}</td>
              <td>{planet.edited}</td>
              <td>{planet.url}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Table;
