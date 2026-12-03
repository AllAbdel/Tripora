import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useTheme } from '@/stores/theme';
import { ChoixDuStyle } from './ChoixDuStyle';

beforeEach(() => {
  useTheme.setState({ style: 'epure' });
  delete document.documentElement.dataset.style;
});

it('le verre est le style par défaut, et remplace une fois l’ancien défaut rangé', async () => {
  expect(useTheme.getInitialState().style).toBe('verre');
  const { migrate } = useTheme.persist.getOptions();
  expect(await migrate!({ style: 'epure' }, 0)).toMatchObject({ style: 'verre' });
  expect(await migrate!({ style: 'carnet' }, 0)).toMatchObject({ style: 'carnet' });
  expect(await migrate!({ style: 'epure' }, 1)).toMatchObject({ style: 'epure' });
});

describe('le choix du style', () => {
  it('épuré ; le carnet se choisit, et habille aussitôt la page', async () => {
    render(<ChoixDuStyle />);
    const groupe = screen.getByRole('radiogroup', { name: 'Style' });
    expect(groupe).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Épuré/u })).toHaveAttribute('aria-checked', 'true');

    await userEvent.click(screen.getByRole('radio', { name: /Carnet/u }));
    expect(useTheme.getState().style).toBe('carnet');
    expect(document.documentElement.dataset.style).toBe('carnet');
    expect(screen.getByRole('radio', { name: /Carnet/u })).toHaveAttribute('aria-checked', 'true');

    await userEvent.click(screen.getByRole('radio', { name: /Épuré/u }));
    expect(document.documentElement.dataset.style).toBe('epure');
  });

  it('le verre se choisit comme les autres', async () => {
    render(<ChoixDuStyle />);
    expect(screen.getAllByRole('radio')).toHaveLength(3);
    await userEvent.click(screen.getByRole('radio', { name: /Verre/u }));
    expect(useTheme.getState().style).toBe('verre');
    expect(document.documentElement.dataset.style).toBe('verre');
    expect(screen.getByRole('radio', { name: /Verre/u })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: /Épuré/u })).toHaveAttribute('aria-checked', 'false');
  });
});
