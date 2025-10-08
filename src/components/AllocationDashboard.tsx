import { User, Briefcase, Globe, Upload } from '../icons';
import type { AllocationRecord, AllocationSummary } from '../types';

interface AllocationDashboardProps {
  allocations: AllocationRecord[];
  summary: AllocationSummary | null;
}

export function AllocationDashboard({ allocations, summary }: AllocationDashboardProps) {
  if (!summary) {
    return (
      <div className="card text-center py-12">
        <div className="text-gray-500">
          <Upload className="mx-auto h-16 w-16 mb-4" />
          <h3 className="text-lg font-medium">No data available</h3>
          <p>Upload an Excel file to see allocation summaries</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold">{summary.byUser.length}</h3>
              <p className="text-gray-600">Total Users</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold">{summary.byProject.length}</h3>
              <p className="text-gray-600">Active Projects</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Globe className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold">{summary.byRynek.length}</h3>
              <p className="text-gray-600">Markets</p>
            </div>
          </div>
        </div>
      </div>

      {/* Allocation by User */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Allocation by User</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Total Allocation</th>
                <th>Available Capacity</th>
                <th>Projects</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {summary.byUser.map((user, index) => (
                <tr key={index}>
                  <td className="font-medium">{user.user}</td>
                  <td>
                    <div className="flex items-center">
                      <span className="mr-2">{user.totalAllocation}%</span>
                      <div className="progress-bar w-20">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${user.totalAllocation}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.availableCapacity > 25 
                        ? 'bg-green-100 text-green-800'
                        : user.availableCapacity > 0
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.availableCapacity}%
                    </span>
                  </td>
                  <td>{user.projects.length}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.availableCapacity <= 0
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {user.availableCapacity <= 0 ? 'Overallocated' : 'Available'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocation by Project */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Allocation by Project</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Total Allocation</th>
                <th>Team Members</th>
                <th>Markets</th>
              </tr>
            </thead>
            <tbody>
              {summary.byProject.map((project, index) => (
                <tr key={index}>
                  <td className="font-medium">{project.project}</td>
                  <td>{project.totalAllocation}%</td>
                  <td>{project.users.length}</td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {[...new Set(project.users.map(u => u.rynek))].map((rynek, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {rynek}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocation by Market */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Allocation by Market (Rynek)</h3>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Market</th>
                <th>Total Allocation</th>
                <th>Projects</th>
                <th>Resource Distribution</th>
              </tr>
            </thead>
            <tbody>
              {summary.byRynek.map((rynek, index) => (
                <tr key={index}>
                  <td className="font-medium">{rynek.rynek}</td>
                  <td>{rynek.totalAllocation}%</td>
                  <td>{rynek.projects.length}</td>
                  <td>
                    <div className="text-sm">
                      {rynek.projects.map((project, idx) => (
                        <div key={idx} className="flex justify-between py-1">
                          <span>{project.project}</span>
                          <span className="text-gray-600">{project.allocation}%</span>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}