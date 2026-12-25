import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ServiceStatus } from './service-status';

describe('ServiceStatus', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reports an unavailable API instead of implying a successful connection', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<ServiceStatus />);

    expect(await screen.findByText('API unavailable')).toBeInTheDocument();
  });
});
