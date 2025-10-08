import React, { useState } from 'react';
import type { ExternalInterfaceConfig as ExternalInterfaceConfigType } from '../types';

export const ExternalInterfaceConfig: React.FC = () => {
  const [config, setConfig] = useState<ExternalInterfaceConfigType>({
    endpoint: '',
    apiKey: '',
    method: 'GET',
    headers: {},
    mapping: {
      userField: '',
      projectField: '',
      rynekField: '',
      allocationField: '',
      startDateField: '',
      endDateField: ''
    }
  });

  const [newHeaderKey, setNewHeaderKey] = useState('');
  const [newHeaderValue, setNewHeaderValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!config.endpoint) {
      alert('Please provide an endpoint URL.');
      return;
    }

    // Save configuration (in a real app, this would be sent to backend)
    console.log('Saving external interface configuration:', config);
    alert('Configuration saved successfully!');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      if (parent === 'mapping') {
        setConfig(prev => ({
          ...prev,
          mapping: {
            ...prev.mapping,
            [child]: value
          }
        }));
      }
    } else {
      setConfig(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const addHeader = () => {
    if (newHeaderKey && newHeaderValue) {
      setConfig(prev => ({
        ...prev,
        headers: {
          ...prev.headers,
          [newHeaderKey]: newHeaderValue
        }
      }));
      setNewHeaderKey('');
      setNewHeaderValue('');
    }
  };

  const removeHeader = (key: string) => {
    setConfig(prev => {
      const newHeaders = { ...prev.headers };
      delete newHeaders[key];
      return {
        ...prev,
        headers: newHeaders
      };
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">External Interface Configuration</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Configuration */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">API Configuration</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="endpoint" className="block text-sm font-medium text-gray-700 mb-1">
                Endpoint URL *
              </label>
              <input
                type="url"
                id="endpoint"
                name="endpoint"
                value={config.endpoint}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://api.example.com/allocations"
                required
              />
            </div>

            <div>
              <label htmlFor="method" className="block text-sm font-medium text-gray-700 mb-1">
                HTTP Method
              </label>
              <select
                id="method"
                name="method"
                value={config.method}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-1">
                API Key (Optional)
              </label>
              <input
                type="password"
                id="apiKey"
                name="apiKey"
                value={config.apiKey}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter API key if required"
              />
            </div>
          </div>
        </div>

        {/* Headers Configuration */}
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">HTTP Headers</h3>
          
          <div className="space-y-2">
            {Object.entries(config.headers || {}).map(([key, value]) => (
              <div key={key} className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-600 min-w-32">{key}:</span>
                <span className="text-sm text-gray-800 flex-1">{value}</span>
                <button
                  type="button"
                  onClick={() => removeHeader(key)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-4">
            <input
              type="text"
              value={newHeaderKey}
              onChange={(e) => setNewHeaderKey(e.target.value)}
              placeholder="Header name"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              value={newHeaderValue}
              onChange={(e) => setNewHeaderValue(e.target.value)}
              placeholder="Header value"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addHeader}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              Add Header
            </button>
          </div>
        </div>

        {/* Field Mapping */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">Field Mapping</h3>
          <p className="text-sm text-gray-600 mb-4">
            Map the external system fields to our internal allocation fields:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="mapping.userField" className="block text-sm font-medium text-gray-700 mb-1">
                User Field
              </label>
              <input
                type="text"
                id="mapping.userField"
                name="mapping.userField"
                value={config.mapping.userField}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., employee_name"
              />
            </div>

            <div>
              <label htmlFor="mapping.projectField" className="block text-sm font-medium text-gray-700 mb-1">
                Project Field
              </label>
              <input
                type="text"
                id="mapping.projectField"
                name="mapping.projectField"
                value={config.mapping.projectField}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., project_code"
              />
            </div>

            <div>
              <label htmlFor="mapping.rynekField" className="block text-sm font-medium text-gray-700 mb-1">
                Rynek Field
              </label>
              <input
                type="text"
                id="mapping.rynekField"
                name="mapping.rynekField"
                value={config.mapping.rynekField}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., market_segment"
              />
            </div>

            <div>
              <label htmlFor="mapping.allocationField" className="block text-sm font-medium text-gray-700 mb-1">
                Allocation Field
              </label>
              <input
                type="text"
                id="mapping.allocationField"
                name="mapping.allocationField"
                value={config.mapping.allocationField}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., allocation_percentage"
              />
            </div>

            <div>
              <label htmlFor="mapping.startDateField" className="block text-sm font-medium text-gray-700 mb-1">
                Start Date Field
              </label>
              <input
                type="text"
                id="mapping.startDateField"
                name="mapping.startDateField"
                value={config.mapping.startDateField}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., start_date"
              />
            </div>

            <div>
              <label htmlFor="mapping.endDateField" className="block text-sm font-medium text-gray-700 mb-1">
                End Date Field
              </label>
              <input
                type="text"
                id="mapping.endDateField"
                name="mapping.endDateField"
                value={config.mapping.endDateField}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., end_date"
              />
            </div>
          </div>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};