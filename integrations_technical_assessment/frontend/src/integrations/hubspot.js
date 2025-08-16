import { handleAuthorize, handleGetCredentials } from '../integration-form';

export const authorizeHubspot = async (userId, orgId) => {
  return await handleAuthorize('hubspot', userId, orgId);
};

export const getHubspotCredentials = async (userId, orgId) => {
  return await handleGetCredentials('hubspot', userId, orgId);
};

export const getHubspotItems = async (credentials) => {
  try {
    const formData = new FormData();
    formData.append('credentials', JSON.stringify(credentials));

    const response = await fetch('http://localhost:8000/integrations/hubspot/get_hubspot_items', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to fetch HubSpot items');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching HubSpot items:', error);
    throw error;
  }
};