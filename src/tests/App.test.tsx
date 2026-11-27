import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { vi } from 'vitest';
import { testData } from './mock/mockData';
import PlanetsProvider from '../components/Context/planets.provider';

describe('Teste da aplicação toda', () => {
  beforeEach(() => {
    global.fetch = vi.fn().mockResolvedValue({
      json: async () => testData
    });
  })
  it('Teste se renderiza o componente <App />', async () => {
    render(<App />);
    const inputHeader = await screen.findAllByRole("textbox");
    expect(inputHeader).toHaveLength(2);
  });

  it('Teste se renderiza os input de pesquisa', async () => {
    render(<App />);
    
    const inputElements = await screen.findAllByRole('textbox');
    
    inputElements.forEach((input) => {
      expect(input).toBeInTheDocument();
    });
  });

  it('Deve renderizar o seletor de filtro de coluna',async () => {
    render(<App />);
    const selectorElement = await screen.findByTestId('column-filter');
    expect(selectorElement).toBeInTheDocument();
  });

  it('Teste se renderiza o seletor de filtro de operador', async() => {
    render(<App />);
    const linkElement = await screen.findByTestId('comparison-filter');
    expect(linkElement).toBeInTheDocument();
  });

  it('Teste se renderiza uma caixa de texto que só aceita números',async () => {
    render(<App />);
    const linkElement = await screen.findByTestId('value-filter');
    expect(linkElement).toBeInTheDocument();
  });


  it('Teste se renderiza o seletor de filtro de coluna com as opções corretas',async () => {
    render(<App />);
    const linkElement =  await screen.findByTestId('column-filter');
    expect(linkElement).toBeInTheDocument();
    expect(linkElement).toHaveLength(5);
  });

  it('Teste se renderiza o seletor de filtro de operador com as opções corretas', async () => {
    render(<App />);
    const linkElement = await screen.findByTestId('comparison-filter');
    expect(linkElement).toBeInTheDocument();
    expect(linkElement).toHaveLength(3);
  });
});

describe('Testando eventos de usuários na aplicação', () => { 

  it('Teste se o botão de filtrar funciona',async () => {
    render(<App />);
    const linkElement = await screen.findByTestId('button-filter');
    expect(linkElement).toBeInTheDocument();
    userEvent.click(linkElement);
  }
  );

  it('Teste se o botão de resetar funciona',async () => {
    render(<App />);
    const linkElement = await screen.findByTestId('button-filter');
    expect(linkElement).toBeInTheDocument();
    userEvent.click(linkElement);
  }
  );

  it('Teste a funcionalidade de filtrar por nome', async() => {
    render(<App />);
    const linkElement = await screen.findByTestId('name-filter');
    expect(linkElement).toBeInTheDocument();
    userEvent.type(linkElement, 'Alderaan');
  }
  );

  it('Teste a funcionalidade de filtrar por coluna', async() => {
    render(<App />);
    const linkElement = await screen.findByTestId('column-filter');
    expect(linkElement).toBeInTheDocument();
    userEvent.selectOptions(linkElement, 'population');
  }
  );

  it('Teste a funcionalidade de filtrar por operador',async () => {
    render(<App />);
    const linkElement = await screen.findByTestId('comparison-filter');
    expect(linkElement).toBeInTheDocument();
    userEvent.selectOptions(linkElement, 'maior que');
  }
  );

  it('Teste a funcionalidade de filtrar por valor',async () => {
    render(<App />);
    const linkElement = await screen.findByTestId('value-filter');
    expect(linkElement).toBeInTheDocument();
    userEvent.type(linkElement, '100000');
  }
  );

  it('Teste a functionalidade de filtrar por coluna, operador e valor',async () => {
    render(<App />);
    screen.debug()
    const columnOptions = await screen.findByTestId('column-filter');
    expect(columnOptions).toBeInTheDocument();
    userEvent.selectOptions(columnOptions, 'orbital_period');
    const operatorOptions = await screen.findByTestId('comparison-filter');
    expect(operatorOptions).toBeInTheDocument();
    userEvent.selectOptions(operatorOptions, 'igual a');
    const ValueInput =  await screen.findByTestId('value-filter');
    expect(ValueInput).toBeInTheDocument();
    userEvent.type(ValueInput, '304');
    const FilterButton = await screen.findByTestId('button-filter');
    expect(FilterButton).toBeInTheDocument();
    userEvent.click(FilterButton);
    const tableInfo = await screen.findByRole('table');
    expect(tableInfo).toBeInTheDocument();
    userEvent.click(FilterButton);

  }
  );

})
