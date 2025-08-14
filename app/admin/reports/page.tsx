'use client';

import { FileText, Download, Calendar, Filter } from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    {
      name: 'Sales Report',
      description: 'Detailed sales data and revenue analytics',
      lastGenerated: '2 hours ago',
      type: 'sales'
    },
    {
      name: 'Product Performance',
      description: 'Product-wise sales and inventory data',
      lastGenerated: '1 day ago',
      type: 'products'
    },
    {
      name: 'Customer Analytics',
      description: 'Customer behavior and demographics',
      lastGenerated: '3 days ago',
      type: 'customers'
    },
    {
      name: 'Inventory Report',
      description: 'Stock levels and inventory management',
      lastGenerated: '1 week ago',
      type: 'inventory'
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <div className="flex space-x-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            <Calendar className="h-4 w-4" />
            Date Range
          </button>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{report.name}</h3>
                  <p className="text-sm text-gray-500">{report.description}</p>
                  <p className="text-xs text-gray-400 mt-1">Last generated: {report.lastGenerated}</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm">
                <Download className="h-3 w-3" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Generate Custom Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Sales Report</option>
              <option>Product Report</option>
              <option>Customer Report</option>
              <option>Inventory Report</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
              <option>Custom range</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}