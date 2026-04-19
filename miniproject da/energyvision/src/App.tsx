/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from "react";
import { 
  BarChart, Bar, 
  LineChart, Line, 
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { 
  LayoutDashboard, 
  BarChart3, 
  LineChart as LineChartIcon, 
  PieChart as PieChartIcon, 
  Filter, 
  Download, 
  Moon, 
  Sun,
  Flame,
  Zap,
  Droplets,
  Wind,
  TrendingUp,
  Globe,
  ChevronDown,
  ChevronUp,
  Menu,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { energyData, type EnergyDataPoint } from "./data/energyData";
import { cn } from "./lib/utils";

// --- Types ---
type EnergyType = 'coal' | 'oil' | 'gas' | 'renewables';

const ENERGY_COLORS = {
  coal: "#4B5563",      // Gray 600
  oil: "#F59E0B",       // Amber 500
  gas: "#3B82F6",       // Blue 500
  renewables: "#10B981" // Green 500
};

const CHART_TEXT_COLOR = '#9CA3AF'; // Use text-secondary

// --- Components ---

const MetricCard = ({ title, value, unit, icon: Icon, trend, color }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-bg-surface p-5 rounded-xl border border-border-theme shadow-lg"
  >
    <div className="flex items-center justify-between mb-3">
      <div className={cn("p-2 rounded-lg bg-opacity-10", color)}>
        <Icon size={20} className={cn("text-opacity-100", color.replace("bg-", "text-"))} />
      </div>
      {trend && (
        <span className={cn(
          "text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1",
          trend > 0 ? "bg-accent-green/10 text-accent-green" : "bg-red-500/10 text-red-400"
        )}>
          {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
        </span>
      )}
    </div>
    <p className="text-text-secondary text-[11px] font-semibold uppercase tracking-wider mb-2">{title}</p>
    <div className="flex items-baseline gap-1">
      <h3 className="text-2xl font-bold text-text-primary tracking-tight">{value.toLocaleString()}</h3>
      <span className="text-text-secondary text-[12px] font-medium">{unit}</span>
    </div>
  </motion.div>
);

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<string>("All");
  const [yearRange, setYearRange] = useState<[number, number]>([2015, 2023]);
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to Dark
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Force dark class
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // ... (rest of the data derived logic remains same)
  const filteredData = useMemo(() => {
    return energyData.filter(d => 
      (selectedCountry === "All" || d.country === selectedCountry) &&
      d.year >= yearRange[0] && d.year <= yearRange[1]
    );
  }, [selectedCountry, yearRange]);

  const countries = useMemo(() => ["All", ...Array.from(new Set(energyData.map(d => d.country)))], []);
  const years = useMemo(() => Array.from(new Set(energyData.map(d => d.year))).sort((a, b) => a - b), []);

  const totalConsumption = useMemo(() => filteredData.reduce((acc, curr) => acc + curr.consumption, 0), [filteredData]);
  const avgRenewalShare = useMemo(() => {
    if (filteredData.length === 0) return 0;
    const totalRenewable = filteredData.reduce((acc, curr) => acc + curr.renewables, 0);
    return Math.round((totalRenewable / totalConsumption) * 100);
  }, [filteredData, totalConsumption]);

  const highestConsumptionCountry = useMemo(() => {
    const countryMap = filteredData.reduce((acc, curr) => {
      acc[curr.country] = (acc[curr.country] || 0) + curr.consumption;
      return acc;
    }, {} as Record<string, number>);
    
    let currentMax = 0;
    let topCountry = "N/A";
    
    for (const [name, val] of Object.entries(countryMap)) {
      const consumptionValue = val as number;
      if (consumptionValue > currentMax) {
        currentMax = consumptionValue;
        topCountry = name;
      }
    }
    
    return { name: topCountry, value: currentMax };
  }, [filteredData]);

  // Chart Data Preparation
  const lineChartData = useMemo(() => {
    const grouped = filteredData.reduce((acc, curr) => {
      const existing = acc.find(a => a.year === curr.year);
      if (existing) {
        existing.coal += curr.coal;
        existing.oil += curr.oil;
        existing.gas += curr.gas;
        existing.renewables += curr.renewables;
        existing.total += curr.consumption;
      } else {
        acc.push({ ...curr, total: curr.consumption });
      }
      return acc;
    }, [] as any[]);
    return grouped.sort((a, b) => a.year - b.year);
  }, [filteredData]);

  const barChartData = useMemo(() => {
    const countryAgg = filteredData.reduce((acc, curr) => {
      const existing = acc.find(a => a.country === curr.country);
      if (existing) {
        existing.consumption += curr.consumption;
      } else {
        acc.push({ country: curr.country, consumption: curr.consumption });
      }
      return acc;
    }, [] as any[]);
    return countryAgg.sort((a, b) => b.consumption - a.consumption);
  }, [filteredData]);

  const pieChartData = useMemo(() => {
    const sources = { coal: 0, oil: 0, gas: 0, renewables: 0 };
    filteredData.forEach(d => {
      sources.coal += d.coal;
      sources.oil += d.oil;
      sources.gas += d.gas;
      sources.renewables += d.renewables;
    });
    return [
      { name: 'Coal', value: sources.coal, fill: ENERGY_COLORS.coal },
      { name: 'Oil', value: sources.oil, fill: ENERGY_COLORS.oil },
      { name: 'Gas', value: sources.gas, fill: ENERGY_COLORS.gas },
      { name: 'Renewables', value: sources.renewables, fill: ENERGY_COLORS.renewables },
    ];
  }, [filteredData]);

  const handleExport = () => {
    // Basic implementation: Download data as JSON
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredData));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `energy_data_${selectedCountry}_${yearRange[0]}_${yearRange[1]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="flex h-screen bg-bg-base text-text-primary font-sans transition-colors duration-300 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 240 : 72, opacity: 1 }}
        className="bg-bg-surface border-r border-border-theme h-full flex flex-col z-20"
      >
        <div className="p-4 h-full flex flex-col items-center">
          <div className="flex items-center gap-3 mb-10 overflow-hidden w-full px-2">
            <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center text-white shrink-0 font-bold">
              E
            </div>
            {isSidebarOpen && <span className="text-lg font-bold">EnergyVision</span>}
          </div>

          <nav className="space-y-6 flex-1 w-full overflow-hidden">
            <div className="w-full">
              {isSidebarOpen && <p className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] mb-4 px-2">Main Menu</p>}
              <div className="space-y-2">
                <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg bg-accent-blue/10 text-accent-blue font-medium text-sm transition-all">
                  <LayoutDashboard size={20} />
                  {isSidebarOpen && <span>Dashboard</span>}
                </button>
                <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-text-secondary hover:bg-white/5 transition-all text-sm">
                  <Globe size={20} />
                  {isSidebarOpen && <span>World View</span>}
                </button>
              </div>
            </div>
          </nav>

          <div className="mt-auto pt-6 border-t border-border-theme w-full">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex items-center justify-center w-full p-3 rounded-lg bg-bg-card text-text-secondary hover:text-text-primary transition-all"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-18 border-b border-border-theme bg-bg-base/80 backdrop-blur-sm flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-md transition-colors text-text-secondary"
            >
              <Menu size={18} />
            </button>
            <div className="title-group">
              <h1 className="text-[20px] font-semibold text-text-primary tracking-tight">
                Global Energy Consumption
              </h1>
              <p className="text-[13px] text-text-secondary">Real-time analytics & predictive modeling</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <select 
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="h-9 min-w-[140px] bg-bg-surface border border-border-theme rounded-md px-3 text-[13px] text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue"
              >
                {countries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select 
                value={yearRange[0]}
                onChange={(e) => setYearRange([parseInt(e.target.value), yearRange[1]])}
                className="h-9 bg-bg-surface border border-border-theme rounded-md px-3 text-[13px] text-text-primary"
              >
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <button 
              onClick={handleExport}
              className="h-9 px-4 bg-accent-blue hover:bg-accent-blue/90 text-white rounded-md text-[13px] font-medium transition-all"
            >
              Export View
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard 
              title="Total Consumption" 
              value={totalConsumption} 
              unit="TWh" 
              icon={Zap} 
              trend={2.4} 
              color="bg-accent-blue"
            />
            <MetricCard 
              title="Renewable Share" 
              value={avgRenewalShare} 
              unit="%" 
              icon={Droplets} 
              trend={5.1} 
              color="bg-accent-green"
            />
            <MetricCard 
              title="Carbon Intensity" 
              value={(totalConsumption * 0.45).toFixed(1)} 
              unit="g/MJ" 
              icon={Flame} 
              trend={-0.8}
              color="bg-accent-amber"
            />
            <MetricCard 
              title="Top Consumer" 
              value={highestConsumptionCountry.name} 
              unit="" 
              icon={Globe} 
              color="bg-accent-blue"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* Line Chart: Consumption Trend */}
            <div className="xl:col-span-2 bg-bg-surface p-6 rounded-xl border border-border-theme shadow-sm">
              <div className="chart-header flex justify-between items-center mb-6">
                <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2">
                  <LineChartIcon size={14} className="text-accent-blue" />
                  Historical Consumption Trends
                </h3>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-[11px] text-text-secondary">
                    <span className="w-2 h-2 rounded-full bg-accent-blue" /> Fossil
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-text-secondary">
                    <span className="w-2 h-2 rounded-full bg-accent-green" /> Renewables
                  </div>
                </div>
              </div>
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: CHART_TEXT_COLOR, fontSize: 11 }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: CHART_TEXT_COLOR, fontSize: 11 }} 
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1A1D23', 
                        borderColor: 'rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        color: '#F3F4F6',
                        fontSize: '12px'
                      }} 
                    />
                    <Line type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 0 }} />
                    <Line type="monotone" dataKey="renewables" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4, fill: '#10B981', strokeWidth: 0 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart: Distribution */}
            <div className="bg-bg-surface p-6 rounded-xl border border-border-theme shadow-sm">
              <h3 className="text-sm font-semibold text-text-primary mb-6 flex items-center gap-2">
                <PieChartIcon size={14} className="text-accent-amber" />
                By Source
              </h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1A1D23', 
                        borderColor: 'rgba(255,255,255,0.08)',
                        borderRadius: '8px'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {pieChartData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-[11px] text-text-secondary whitespace-nowrap">{item.name} ({Math.round((item.value / totalConsumption) * 100)}%)</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bar Chart: Geographic Intensity */}
            <div className="xl:col-span-3 bg-bg-surface p-6 rounded-xl border border-border-theme shadow-sm">
              <h3 className="text-sm font-semibold text-text-primary mb-8 flex items-center gap-2">
                <BarChart3 size={14} className="text-accent-blue" />
                Geographic Consumption Intensity (Top Nations)
              </h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="country" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: CHART_TEXT_COLOR, fontSize: 11 }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: CHART_TEXT_COLOR, fontSize: 11 }} 
                    />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                      contentStyle={{ 
                        backgroundColor: '#1A1D23', 
                        borderColor: 'rgba(255,255,255,0.08)',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar 
                      dataKey="consumption" 
                      fill="#3B82F6" 
                      radius={[4, 4, 0, 0]} 
                      barSize={40}
                      opacity={0.8}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Summary Bar */}
          <div className="bg-accent-blue/10 border border-accent-blue/20 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="bg-accent-blue px-2 py-0.5 rounded text-[10px] font-bold text-white w-fit">INSIGHT</span>
            <p className="text-[13px] text-text-primary">
              Renewable energy installations in the <strong>{selectedCountry === 'All' ? 'global' : selectedCountry}</strong> region have exceeded fossil fuel growth trends.
            </p>
            <span className="sm:ml-auto text-[11px] text-text-secondary opacity-60">Last Updated: Just now</span>
          </div>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
}
