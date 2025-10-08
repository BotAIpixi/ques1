import { useState, useCallback } from 'react';
import { FileUploader } from './components/FileUploader.tsx';
import { AllocationDashboard } from './components/AllocationDashboard.tsx';
import { AutoAllocationForm } from './components/AutoAllocationForm.tsx';
import { ExternalInterfaceConfig } from './components/ExternalInterfaceConfig.tsx';
import { Header } from './components/Header.tsx';
import { Navigation } from './components/Navigation.tsx';
import type { AllocationRecord, AllocationSummary } from './types';

type TabType = 'dashboard' | 'upload' | 'auto-allocate' | 'external-config';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [allocations, setAllocations] = useState<AllocationRecord[]>([]);
  const [summary, setSummary] = useState<AllocationSummary | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileUpload = useCallback(async (data: AllocationRecord[]) => {
    setIsLoading(true);
    try {
      setAllocations(data);
      // Calculate summary
      const newSummary = calculateSummary(data);
      setSummary(newSummary);
    } catch (error) {
      console.error('Error processing file:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAutoAllocation = useCallback((newAllocations: AllocationRecord[]) => {
    const updatedAllocations = [...allocations, ...newAllocations];
    setAllocations(updatedAllocations);
    setSummary(calculateSummary(updatedAllocations));
  }, [allocations]);

  const calculateSummary = (data: AllocationRecord[]): AllocationSummary => {
    // Group by user
    const byUser = data.reduce((acc, record) => {
      const existing = acc.find(item => item.user === record.user);
      if (existing) {
        existing.totalAllocation += record.allocation;
        existing.projects.push({
          project: record.project,
          allocation: record.allocation,
          rynek: record.rynek
        });
      } else {
        acc.push({
          user: record.user,
          totalAllocation: record.allocation,
          availableCapacity: 100 - record.allocation,
          projects: [{
            project: record.project,
            allocation: record.allocation,
            rynek: record.rynek
          }]
        });
      }
      return acc;
    }, [] as AllocationSummary['byUser']);

    // Update available capacity
    byUser.forEach(user => {
      user.availableCapacity = 100 - user.totalAllocation;
    });

    // Group by project
    const byProject = data.reduce((acc, record) => {
      const existing = acc.find(item => item.project === record.project);
      if (existing) {
        existing.totalAllocation += record.allocation;
        existing.users.push({
          user: record.user,
          allocation: record.allocation,
          rynek: record.rynek
        });
      } else {
        acc.push({
          project: record.project,
          totalAllocation: record.allocation,
          requiredCapacity: record.allocation,
          users: [{
            user: record.user,
            allocation: record.allocation,
            rynek: record.rynek
          }]
        });
      }
      return acc;
    }, [] as AllocationSummary['byProject']);

    // Group by rynek
    const byRynek = data.reduce((acc, record) => {
      const existing = acc.find(item => item.rynek === record.rynek);
      if (existing) {
        existing.totalAllocation += record.allocation;
        const projectIndex = existing.projects.findIndex(p => p.project === record.project);
        if (projectIndex >= 0) {
          existing.projects[projectIndex].allocation += record.allocation;
          if (!existing.projects[projectIndex].users.includes(record.user)) {
            existing.projects[projectIndex].users.push(record.user);
          }
        } else {
          existing.projects.push({
            project: record.project,
            allocation: record.allocation,
            users: [record.user]
          });
        }
      } else {
        acc.push({
          rynek: record.rynek,
          totalAllocation: record.allocation,
          projects: [{
            project: record.project,
            allocation: record.allocation,
            users: [record.user]
          }]
        });
      }
      return acc;
    }, [] as AllocationSummary['byRynek']);

    return { byUser, byProject, byRynek };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="loading-spinner mr-3"></div>
              <span>Processing data...</span>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <AllocationDashboard 
            allocations={allocations}
            summary={summary}
          />
        )}

        {activeTab === 'upload' && (
          <FileUploader onFileUpload={handleFileUpload} />
        )}

        {activeTab === 'auto-allocate' && (
          <AutoAllocationForm 
            existingAllocations={allocations}
            onAllocationAdd={handleAutoAllocation}
          />
        )}

        {activeTab === 'external-config' && (
          <ExternalInterfaceConfig />
        )}
      </main>
    </div>
  );
}

export default App;