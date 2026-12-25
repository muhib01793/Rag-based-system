'use client';

import { useEffect, useState } from 'react';

type ServiceHealth = {
  status: string;
  service: string;
};

type CheckState = 'checking' | 'online' | 'offline';

export function ServiceStatus() {
  const [state, setState] = useState<CheckState>('checking');
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${baseUrl}/health`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Health check returned ${response.status}`);
        }
        const health = (await response.json()) as ServiceHealth;
        if (health.status !== 'ok' || health.service !== 'api') {
          throw new Error('Unexpected health response');
        }
        setState('online');
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return;
        setState('offline');
      });

    return () => controller.abort();
  }, [baseUrl]);

  const label = {
    checking: 'Checking API…',
    online: 'API responding',
    offline: 'API unavailable'
  }[state];

  return (
    <div className={`service-indicator service-${state}`} role="status" aria-live="polite">
      <span className="service-dot" />
      <span>{label}</span>
    </div>
  );
}
