// Type definitions for Allocation Manager

export interface AllocationRecord {
  id: string;
  user: string;
  project: string;
  rynek: string; // Market
  allocation: number; // Percentage (0-100)
  startDate: Date;
  endDate: Date;
  description?: string;
  status: 'active' | 'pending' | 'completed' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  totalCapacity: number; // Total available percentage (usually 100)
  currentAllocation: number; // Sum of all active allocations
}

export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'planning' | 'completed' | 'on-hold';
  requiredAllocations: number;
  currentAllocations: number;
}

export interface Market {
  id: string;
  name: string;
  region: string;
  priority: 'high' | 'medium' | 'low';
}

export interface AllocationSummary {
  byUser: Array<{
    user: string;
    totalAllocation: number;
    availableCapacity: number;
    projects: Array<{
      project: string;
      allocation: number;
      rynek: string;
    }>;
  }>;
  byProject: Array<{
    project: string;
    totalAllocation: number;
    requiredCapacity: number;
    users: Array<{
      user: string;
      allocation: number;
      rynek: string;
    }>;
  }>;
  byRynek: Array<{
    rynek: string;
    totalAllocation: number;
    projects: Array<{
      project: string;
      allocation: number;
      users: string[];
    }>;
  }>;
}

export interface ExternalInterfaceConfig {
  endpoint: string;
  apiKey?: string;
  method: 'GET' | 'POST' | 'PUT';
  headers?: Record<string, string>;
  mapping: {
    userField: string;
    projectField: string;
    rynekField: string;
    allocationField: string;
    startDateField: string;
    endDateField: string;
  };
}

export interface ValidationResult {
  isValid: boolean;
  errors: Array<{
    field: string;
    message: string;
    severity: 'error' | 'warning';
  }>;
  warnings: Array<{
    field: string;
    message: string;
  }>;
}

export interface ExcelParseResult {
  success: boolean;
  data: AllocationRecord[];
  errors: string[];
  warnings: string[];
  totalRecords: number;
}