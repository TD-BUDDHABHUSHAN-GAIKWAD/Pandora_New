// client/src/lib/api.ts

// Helper function to handle standard API calls
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(endpoint, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

export const api = {
  // Policies Endpoints
  policies: {
    getAll: () => fetchApi<any[]>('/api/policies'),
    create: (policy: any) => fetchApi<any>('/api/policies', {
      method: 'POST',
      body: JSON.stringify(policy)
    }),
    update: (id: number, policy: any) => fetchApi<void>(`/api/policies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(policy)
    }),
    delete: (id: number) => fetchApi<any>(`/api/policies/${id}`, {
      method: 'DELETE'
    })
  },

  // Task Queues Endpoints
  tasks: {
    getAll: () => fetchApi<any[]>('/api/tasks'),
    create: (task: any) => fetchApi<any>('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(task)
    }),
    update: (id: string, task: any) => fetchApi<void>(`/api/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(task)
    }),
    delete: (id: string) => fetchApi<any>(`/api/tasks/${id}`, {
      method: 'DELETE'
    })
  },

  // Form Fields Config Endpoints
  formFields: {
    getAll: () => fetchApi<any[]>('/api/formfields'),
    create: (field: any) => fetchApi<any>('/api/formfields', {
      method: 'POST',
      body: JSON.stringify(field)
    }),
    update: (id: string, field: any) => fetchApi<void>(`/api/formfields/${id}`, {
      method: 'PUT',
      body: JSON.stringify(field)
    }),
    delete: (id: string) => fetchApi<any>(`/api/formfields/${id}`, {
      method: 'DELETE'
    })
  },

  // Form Submission Records Endpoints
  formRecords: {
    getAll: () => fetchApi<any[]>('/api/formrecords'),
    create: (record: any) => fetchApi<any>('/api/formrecords', {
      method: 'POST',
      body: JSON.stringify(record)
    }),
    delete: (id: string) => fetchApi<any>(`/api/formrecords/${id}`, {
      method: 'DELETE'
    })
  }
};

export interface DemoResponse {
  message: string;
}