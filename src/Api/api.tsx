async function fetchPlanets(): Promise<any> {
  const response = await fetch('https://swapi.dev/api/planets');
  if (!response.ok) {
    throw new Error('Erro na resposta da API');
  }

  const data = await response.json();

  const planetsWithoutResidents = data.results.map((planet: any) => {
    const { residents, ...planetWithoutResidents } = planet;
    return planetWithoutResidents;
  });

  return planetsWithoutResidents;
}

export default fetchPlanets;
