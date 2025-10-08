import React, { useState } from 'react';
import type { AllocationRecord } from '../types';

interface AutoAllocationFormProps {
  existingAllocations: AllocationRecord[];
  onAllocationAdd: (allocations: AllocationRecord[]) => void;
}

export const AutoAllocationForm: React.FC<AutoAllocationFormProps> = ({
  existingAllocations,
  onAllocationAdd
}) => {
  const [formData, setFormData] = useState({
    user: '',
    project: '',
    rynek: '',
    allocation: 0,
    startDate: '',
    endDate: '',
    description: '',
    status: 'active' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.user || !formData.project || !formData.rynek || formData.allocation <= 0 || !formData.startDate || !formData.endDate) {
      alert('Please fill in all fields with valid data.');
      return;
    }

    const newAllocation: AllocationRecord = {
      ...formData,
      id: `auto-${Date.now()}`,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate)
    };

    onAllocationAdd([newAllocation]);
    
    // Reset form
    setFormData({
      user: '',
      project: '',
      rynek: '',
      allocation: 0,
      startDate: '',
      endDate: '',
      description: '',
      status: 'active' as const
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'allocation' ? parseFloat(value) || 0 : value
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Auto Allocation</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="user" className="block text-sm font-medium text-gray-700 mb-1">
            User
          </label>
          <input
            type="text"
            id="user"
            name="user"
            value={formData.user}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter user name"
            required
          />
        </div>

        <div>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-1">
            Project
          </label>
          <input
            type="text"
            id="project"
            name="project"
            value={formData.project}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter project name"
            required
          />
        </div>

        <div>
          <label htmlFor="rynek" className="block text-sm font-medium text-gray-700 mb-1">
            Rynek
          </label>
          <input
            type="text"
            id="rynek"
            name="rynek"
            value={formData.rynek}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter rynek"
            required
          />
        </div>

        <div>
          <label htmlFor="allocation" className="block text-sm font-medium text-gray-700 mb-1">
            Allocation (%)
          </label>
          <input
            type="number"
            id="allocation"
            name="allocation"
            value={formData.allocation}
            onChange={handleInputChange}
            min="0"
            max="100"
            step="0.1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter allocation percentage"
            required
          />
        </div>

        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description (Optional)
          </label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter description"
          />
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Add Allocation
        </button>
      </form>

      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-800 mb-3">Current Allocations Summary</h3>
        <div className="text-sm text-gray-600">
          Total Records: {existingAllocations.length}
        </div>
      </div>
    </div>
  );
};