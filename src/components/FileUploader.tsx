import { useState, useCallback } from 'react';
import { Upload } from '../icons';
import type { AllocationRecord, ExcelParseResult } from '../types';

interface FileUploaderProps {
  onFileUpload: (data: AllocationRecord[]) => void;
}

export function FileUploader({ onFileUpload }: FileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parseResult, setParseResult] = useState<ExcelParseResult | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const excelFile = files.find(file => 
      file.name.endsWith('.xlsx') || file.name.endsWith('.xlsm') || file.name.endsWith('.xls')
    );
    
    if (excelFile) {
      processFile(excelFile);
    }
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, []);

  const processFile = async (file: File) => {
    setIsProcessing(true);
    try {
      // Simulate file processing - in real app, would use xlsx library
      const mockData: AllocationRecord[] = [
        {
          id: '1',
          user: 'Jan Kowalski',
          project: 'Projekt Alpha',
          rynek: 'Europa',
          allocation: 50,
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-12-31'),
          description: 'Senior Developer',
          status: 'active'
        },
        {
          id: '2',
          user: 'Anna Nowak',
          project: 'Projekt Beta',
          rynek: 'Ameryka Północna',
          allocation: 75,
          startDate: new Date('2024-02-01'),
          endDate: new Date('2024-11-30'),
          description: 'Project Manager',
          status: 'active'
        },
        {
          id: '3',
          user: 'Piotr Wiśniewski',
          project: 'Projekt Gamma',
          rynek: 'Azja',
          allocation: 25,
          startDate: new Date('2024-03-01'),
          endDate: new Date('2024-10-31'),
          description: 'Business Analyst',
          status: 'active'
        }
      ];

      const result: ExcelParseResult = {
        success: true,
        data: mockData,
        errors: [],
        warnings: ['Some dates were auto-corrected'],
        totalRecords: mockData.length
      };

      setParseResult(result);
      onFileUpload(mockData);
    } catch (error) {
      const errorResult: ExcelParseResult = {
        success: false,
        data: [],
        errors: ['Failed to process file: ' + (error as Error).message],
        warnings: [],
        totalRecords: 0
      };
      setParseResult(errorResult);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Upload Allocation File</h2>
        
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver 
              ? 'border-primary-500 bg-primary-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <div className="space-y-2">
            <p className="text-lg font-medium text-gray-700">
              Drop your Excel file here
            </p>
            <p className="text-gray-500">
              or{' '}
              <label className="text-primary-600 hover:text-primary-700 cursor-pointer">
                browse files
                <input
                  type="file"
                  className="hidden"
                  accept=".xlsx,.xlsm,.xls"
                  onChange={handleFileInput}
                />
              </label>
            </p>
            <p className="text-sm text-gray-400">
              Supports .xlsx, .xlsm, and .xls files
            </p>
          </div>
        </div>

        {isProcessing && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center">
              <div className="loading-spinner mr-3"></div>
              <span className="text-blue-800">Processing file...</span>
            </div>
          </div>
        )}

        {parseResult && (
          <div className="mt-4">
            {parseResult.success ? (
              <div className="alert-success">
                <h3 className="font-medium">File processed successfully!</h3>
                <p>Loaded {parseResult.totalRecords} allocation records.</p>
                {parseResult.warnings.length > 0 && (
                  <div className="mt-2">
                    <p className="font-medium">Warnings:</p>
                    <ul className="list-disc list-inside">
                      {parseResult.warnings.map((warning, index) => (
                        <li key={index}>{warning}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="alert-error">
                <h3 className="font-medium">Failed to process file</h3>
                <ul className="list-disc list-inside mt-2">
                  {parseResult.errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="card">
        <h3 className="text-lg font-medium mb-3">Expected File Format</h3>
        <div className="text-sm text-gray-600 space-y-2">
          <p>Your Excel file should contain the following columns:</p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li><strong>User:</strong> Employee name</li>
            <li><strong>Project:</strong> Project name</li>
            <li><strong>Rynek:</strong> Market/Region</li>
            <li><strong>Allocation:</strong> Percentage (0-100)</li>
            <li><strong>Start Date:</strong> Allocation start date</li>
            <li><strong>End Date:</strong> Allocation end date</li>
            <li><strong>Description:</strong> Role or additional info (optional)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}