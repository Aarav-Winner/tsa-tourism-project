import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, ScatterChart, Scatter, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Download } from 'lucide-react';

const TourismVisualizations = () => {
  const [selectedViz, setSelectedViz] = useState('1A');

  // Data for visualizations
  const globalArrivalsData = [
    { year: '2018', arrivals: 1.41, expected: 1.41 },
    { year: '2019', arrivals: 1.46, expected: 1.46 },
    { year: '2020', arrivals: 0.381, expected: 1.49 },
    { year: '2021', arrivals: 0.454, expected: 1.52 },
    { year: '2022', arrivals: 0.969, expected: 1.55 },
    { year: '2023', arrivals: 1.286, expected: 1.58 }
  ];

  const historicalCrisisData = [
    { crisis: '9/11 (2001)', decline: -0.4 },
    { crisis: 'SARS (2003)', decline: -0.4 },
    { crisis: '2008 Financial Crisis', decline: -4.0 },
    { crisis: 'COVID-19 (2020)', decline: -73.9 }
  ];

  const revenueVsArrivalsData = [
    { year: '2018', arrivals: 1.41, revenue: 1.45 },
    { year: '2019', arrivals: 1.46, revenue: 1.48 },
    { year: '2020', arrivals: 0.381, revenue: 0.571 },
    { year: '2021', arrivals: 0.454, revenue: 0.630 },
    { year: '2022', arrivals: 0.969, revenue: 1.121 },
    { year: '2023', arrivals: 1.286, revenue: 1.342 }
  ];

  const regionalDeclineData = [
    { region: 'Europe & C. Asia', decline: 69.0, 2019: 746, 2020: 231 },
    { region: 'East Asia & Pacific', decline: 84.2, 2019: 360, 2020: 57 },
    { region: 'Americas', decline: 68.5, 2019: 219, 2020: 69 },
    { region: 'Middle East', decline: 72.4, 2019: 87, 2020: 24 },
    { region: 'Sub-Saharan Africa', decline: 73.9, 2019: 69, 2020: 18 },
    { region: 'South Asia', decline: 85.7, 2019: 28, 2020: 4 }
  ];

  const regionalRecoveryData = [
    { region: 'Sub-Saharan Africa', recovery: 96, 2023: 66 },
    { region: 'Europe & C. Asia', recovery: 94, 2023: 702 },
    { region: 'Middle East', recovery: 93, 2023: 81 },
    { region: 'Americas', recovery: 91, 2023: 199 },
    { region: 'South Asia', recovery: 68, 2023: 19 },
    { region: 'East Asia & Pacific', recovery: 64, 2023: 231 }
  ];

  const top50CountriesData = [
    { country: 'France', decline: 46.3, 2019: 217.9, 2020: 117.1 },
    { country: 'Austria', decline: 52.7, 2019: 31.9, 2020: 15.1 },
    { country: 'Germany', decline: 68.5, 2019: 39.6, 2020: 12.4 },
    { country: 'Italy', decline: 69.0, 2019: 65.0, 2020: 20.0 },
    { country: 'Spain', decline: 71.1, 2019: 126.2, 2020: 36.4 },
    { country: 'UK', decline: 72.8, 2019: 40.9, 2020: 11.1 },
    { country: 'USA', decline: 75.6, 2019: 79.3, 2020: 19.3 },
    { country: 'Greece', decline: 78.2, 2019: 34.0, 2020: 7.4 },
    { country: 'Thailand', decline: 80.0, 2019: 40.0, 2020: 8.0 },
    { country: 'China', decline: 81.3, 2019: 162.5, 2020: 30.4 },
    { country: 'Australia', decline: 81.0, 2019: 9.5, 2020: 1.8 },
    { country: 'India', decline: 83.0, 2019: 18.0, 2020: 3.0 },
    { country: 'Singapore', decline: 84.0, 2019: 19.0, 2020: 3.0 },
    { country: 'Malaysia', decline: 85.0, 2019: 26.0, 2020: 4.0 },
    { country: 'Japan', decline: 87.0, 2019: 32.0, 2020: 4.0 },
    { country: 'Hong Kong', decline: 93.0, 2019: 56.0, 2020: 4.0 },
    { country: 'Nepal', decline: 98.0, 2019: 1.2, 2020: 0.03 }
  ];

  const longHaulDependencyData = [
    { country: 'Nepal', longHaulPct: 95, decline: 98 },
    { country: 'Hong Kong', longHaulPct: 85, decline: 93 },
    { country: 'Thailand', longHaulPct: 65, decline: 80 },
    { country: 'Maldives', longHaulPct: 90, decline: 71 },
    { country: 'Australia', longHaulPct: 75, decline: 81 },
    { country: 'Japan', longHaulPct: 70, decline: 87 },
    { country: 'Greece', longHaulPct: 55, decline: 78 },
    { country: 'Spain', longHaulPct: 30, decline: 71 },
    { country: 'Italy', longHaulPct: 35, decline: 69 },
    { country: 'France', longHaulPct: 15, decline: 46 },
    { country: 'Austria', longHaulPct: 10, decline: 53 }
  ];

  const tourismDependencyData = [
    { country: 'Maldives', tourismGDP: 67, gdpDecline: -32, recovery: 85 },
    { country: 'Aruba', tourismGDP: 92, gdpDecline: -27, recovery: 87 },
    { country: 'Seychelles', tourismGDP: 63, gdpDecline: -28, recovery: 91 },
    { country: 'Bahamas', tourismGDP: 48, gdpDecline: -23, recovery: 88 },
    { country: 'St. Lucia', tourismGDP: 62, gdpDecline: -24, recovery: 94 },
    { country: 'Thailand', tourismGDP: 21, gdpDecline: -6.1, recovery: 85 },
    { country: 'Greece', tourismGDP: 20, gdpDecline: -9.0, recovery: 106 },
    { country: 'Spain', tourismGDP: 14.3, gdpDecline: -11.3, recovery: 102 },
    { country: 'Portugal', tourismGDP: 19, gdpDecline: -8.4, recovery: 112 },
    { country: 'USA', tourismGDP: 2.8, gdpDecline: -3.4, recovery: 79 },
    { country: 'China', tourismGDP: 2.3, gdpDecline: 2.3, recovery: 31 }
  ];

  const countryRecoveryData = [
    { country: 'Turkey', recovery: 110, 2019: 51, 2023: 56.1 },
    { country: 'Portugal', recovery: 112, 2019: 27, 2023: 30.3 },
    { country: 'Egypt', recovery: 115, 2019: 13, 2023: 14.9 },
    { country: 'France', recovery: 111, 2019: 217.9, 2023: 241.7 },
    { country: 'Greece', recovery: 106, 2019: 34, 2023: 36.1 },
    { country: 'Spain', recovery: 102, 2019: 126.2, 2023: 128.6 },
    { country: 'Mexico', recovery: 100, 2019: 45, 2023: 45.2 },
    { country: 'Austria', recovery: 99, 2019: 31.9, 2023: 31.5 },
    { country: 'Italy', recovery: 98, 2019: 65, 2023: 63.4 },
    { country: 'UAE', recovery: 95, 2019: 25.3, 2023: 24.1 },
    { country: 'Thailand', recovery: 85, 2019: 40, 2023: 34 },
    { country: 'Singapore', recovery: 82, 2019: 19, 2023: 15.6 },
    { country: 'USA', recovery: 79, 2019: 79.3, 2023: 62.5 },
    { country: 'India', recovery: 65, 2019: 18, 2023: 11.7 },
    { country: 'Japan', recovery: 60, 2019: 32, 2023: 19.2 },
    { country: 'Nepal', recovery: 55, 2019: 1.2, 2023: 0.7 },
    { country: 'Hong Kong', recovery: 40, 2019: 56, 2023: 22.4 },
    { country: 'China', recovery: 31, 2019: 162.5, 2023: 50 }
  ];

  const incomeGroupRecoveryData = [
    { group: 'High-income', arrivalRecovery: 92, revenueRecovery: 95 },
    { group: 'Upper-middle', arrivalRecovery: 85, revenueRecovery: 88 },
    { group: 'Lower-middle', arrivalRecovery: 81, revenueRecovery: 83 },
    { group: 'Low-income', arrivalRecovery: 73, revenueRecovery: 75 }
  ];

  const aviationEmissionsData = [
    { year: '2018', emissions: 1000 },
    { year: '2019', emissions: 1000 },
    { year: '2020', emissions: 400 },
    { year: '2021', emissions: 500 },
    { year: '2022', emissions: 800 },
    { year: '2023', emissions: 1020 }
  ];

  const getColor = (value, max, reverse = false) => {
    const intensity = value / max;
    if (reverse) {
      return intensity > 0.8 ? '#dc2626' : intensity > 0.6 ? '#f97316' : intensity > 0.4 ? '#fbbf24' : '#22c55e';
    }
    return intensity > 0.8 ? '#22c55e' : intensity > 0.6 ? '#fbbf24' : intensity > 0.4 ? '#f97316' : '#dc2626';
  };

  const visualizations = {
    '1A': {
      title: 'Graph 1A: Global Arrivals Timeline 2018-2023',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={globalArrivalsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis label={{ value: 'Arrivals (Billions)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="arrivals" stroke="#2563eb" strokeWidth={3} name="Actual Arrivals" />
            <Line type="monotone" dataKey="expected" stroke="#94a3b8" strokeDasharray="5 5" name="Expected (No COVID)" />
          </LineChart>
        </ResponsiveContainer>
      )
    },
    '1B': {
      title: 'Graph 1B: Historical Crisis Comparison',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={historicalCrisisData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" label={{ value: 'Decline (%)', position: 'bottom' }} />
            <YAxis type="category" dataKey="crisis" width={150} />
            <Tooltip />
            <Bar dataKey="decline" name="% Decline">
              {historicalCrisisData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 3 ? '#dc2626' : '#64748b'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )
    },
    '1C': {
      title: 'Graph 1C: Global Revenue vs Arrivals (Dual-Axis)',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={revenueVsArrivalsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis yAxisId="left" label={{ value: 'Arrivals (B)', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Revenue ($T)', angle: 90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="arrivals" stroke="#2563eb" strokeWidth={2} name="Arrivals (B)" />
            <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={2} name="Revenue ($T)" />
          </LineChart>
        </ResponsiveContainer>
      )
    },
    '2A-1': {
      title: 'Graph 2A-1: Regional Decline Rates',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={regionalDeclineData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" label={{ value: 'Decline (%)', position: 'bottom' }} />
            <YAxis type="category" dataKey="region" width={150} />
            <Tooltip />
            <Bar dataKey="decline" name="% Decline">
              {regionalDeclineData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.decline, 100, true)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )
    },
    '2A-3': {
      title: 'Graph 2A-3: Regional Recovery 2023',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={regionalRecoveryData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="region" angle={-15} textAnchor="end" height={100} />
            <YAxis label={{ value: 'Recovery % of 2019', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Bar dataKey="recovery" name="% Recovery">
              {regionalRecoveryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.recovery, 100, false)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )
    },
    '3A-1': {
      title: 'Graph 3A-1: Top Countries Decline Rate (Selected)',
      component: (
        <ResponsiveContainer width="100%" height={500}>
          <BarChart data={top50CountriesData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" label={{ value: 'Decline (%)', position: 'bottom' }} />
            <YAxis type="category" dataKey="country" width={100} />
            <Tooltip />
            <Bar dataKey="decline" name="% Decline">
              {top50CountriesData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.decline, 100, true)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )
    },
    '3A-4': {
      title: 'Graph 3A-4: Decline Rate vs 2019 Volume',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" dataKey="2019" name="2019 Arrivals (M)" label={{ value: '2019 Arrivals (M)', position: 'bottom' }} />
            <YAxis type="number" dataKey="decline" name="Decline %" label={{ value: 'Decline %', angle: -90, position: 'insideLeft' }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-2 border border-gray-300 rounded shadow">
                    <p className="font-semibold">{payload[0].payload.country}</p>
                    <p>2019: {payload[0].payload['2019']}M</p>
                    <p>Decline: {payload[0].payload.decline}%</p>
                  </div>
                );
              }
              return null;
            }} />
            <Scatter data={top50CountriesData} fill="#2563eb" />
          </ScatterChart>
        </ResponsiveContainer>
      )
    },
    '3C-2': {
      title: 'Graph 3C-2: Long-Haul Dependency vs Decline',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" dataKey="longHaulPct" name="Long-Haul %" label={{ value: 'Long-Haul Tourism %', position: 'bottom' }} />
            <YAxis type="number" dataKey="decline" name="Decline %" label={{ value: 'Decline %', angle: -90, position: 'insideLeft' }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-2 border border-gray-300 rounded shadow">
                    <p className="font-semibold">{payload[0].payload.country}</p>
                    <p>Long-haul: {payload[0].payload.longHaulPct}%</p>
                    <p>Decline: {payload[0].payload.decline}%</p>
                  </div>
                );
              }
              return null;
            }} />
            <Scatter data={longHaulDependencyData} fill="#dc2626" />
          </ScatterChart>
        </ResponsiveContainer>
      )
    },
    'Economic-1': {
      title: 'Graph Economic-1: Revenue Recovery vs Arrivals Recovery',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={revenueVsArrivalsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis label={{ value: 'Index (2019 = 100)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="arrivals" stroke="#2563eb" strokeWidth={2} name="Arrivals" />
            <Line type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={2} name="Revenue" />
          </LineChart>
        </ResponsiveContainer>
      )
    },
    'Economic-2': {
      title: 'Graph Economic-2: Tourism % GDP vs GDP Decline 2020',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" dataKey="tourismGDP" name="Tourism % GDP" label={{ value: 'Tourism % of GDP (2019)', position: 'bottom' }} />
            <YAxis type="number" dataKey="gdpDecline" name="GDP Decline %" label={{ value: 'GDP Decline % (2020)', angle: -90, position: 'insideLeft' }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-2 border border-gray-300 rounded shadow">
                    <p className="font-semibold">{payload[0].payload.country}</p>
                    <p>Tourism: {payload[0].payload.tourismGDP}% of GDP</p>
                    <p>GDP Decline: {payload[0].payload.gdpDecline}%</p>
                  </div>
                );
              }
              return null;
            }} />
            <Scatter data={tourismDependencyData} fill="#f59e0b" />
          </ScatterChart>
        </ResponsiveContainer>
      )
    },
    'Recovery-3': {
      title: 'Graph Recovery-3: Country Recovery Rankings',
      component: (
        <ResponsiveContainer width="100%" height={600}>
          <BarChart data={countryRecoveryData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" label={{ value: 'Recovery % of 2019', position: 'bottom' }} />
            <YAxis type="category" dataKey="country" width={100} />
            <Tooltip />
            <Bar dataKey="recovery" name="% Recovery">
              {countryRecoveryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.recovery, 115, false)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )
    },
    'Social-3': {
      title: 'Graph Social-3: Recovery by Income Group',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={incomeGroupRecoveryData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="group" />
            <YAxis label={{ value: 'Recovery % of 2019', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="arrivalRecovery" fill="#2563eb" name="Arrival Recovery %" />
            <Bar dataKey="revenueRecovery" fill="#16a34a" name="Revenue Recovery %" />
          </BarChart>
        </ResponsiveContainer>
      )
    },
    'Social-1': {
      title: 'Graph Social-1: Aviation Emissions 2018-2023',
      component: (
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={aviationEmissionsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis label={{ value: 'CO₂ Emissions (Million Metric Tons)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Area type="monotone" dataKey="emissions" stroke="#dc2626" fill="#fca5a5" name="CO₂ Emissions" />
          </AreaChart>
        </ResponsiveContainer>
      )
    }
  };

  const vizCategories = [
    { name: 'Global Impact', ids: ['1A', '1B', '1C'] },
    { name: 'Regional Analysis', ids: ['2A-1', '2A-3'] },
    { name: 'Country Analysis', ids: ['3A-1', '3A-4', '3C-2'] },
    { name: 'Economic Analysis', ids: ['Economic-1', 'Economic-2'] },
    { name: 'Recovery Patterns', ids: ['Recovery-3'] },
    { name: 'Social Impacts', ids: ['Social-1', 'Social-3'] }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            COVID-19 Tourism Impact: Visualization Library
          </h1>
          <p className="text-gray-600 mb-4">
            Complete set of graphs and tables for the Global Tourism Analysis (2020-2023)
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Download size={16} />
            <span>Each visualization can be exported by right-clicking → Save Image</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-4 sticky top-6">
              <h2 className="font-semibold text-lg mb-4">Visualizations</h2>
              {vizCategories.map((category) => (
                <div key={category.name} className="mb-4">
                  <h3 className="font-medium text-sm text-gray-700 mb-2">{category.name}</h3>
                  <div className="space-y-1">
                    {category.ids.map((id) => (
                      <button
                        key={id}
                        onClick={() => setSelectedViz(id)}
                        className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                          selectedViz === id
                            ? 'bg-blue-100 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {id}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Visualization Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {visualizations[selectedViz]?.title || 'Select a visualization'}
              </h2>
              {visualizations[selectedViz]?.component}
              
              {/* Usage Instructions */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">How to use this in your document:</h3>
                <p className="text-sm text-blue-800 mb-2">
                  In your final document, insert: <code className="bg-blue-100 px-2 py-1 rounded">[INSERT VISUAL: {selectedViz}]</code>
                </p>
                <p className="text-sm text-blue-700">
                  This visualization corresponds to <strong>{visualizations[selectedViz]?.title}</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Reference Guide */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Reference: All Visualizations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.keys(visualizations).map((key) => (
              <div
                key={key}
                onClick={() => setSelectedViz(key)}
                className="p-4 border rounded-lg cursor-pointer hover:border-blue-500 hover:shadow transition-all"
              >
                <h3 className="font-semibold text-sm text-gray-900 mb-1">{key}</h3>
                <p className="text-xs text-gray-600">{visualizations[key].title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourismVisualizations;