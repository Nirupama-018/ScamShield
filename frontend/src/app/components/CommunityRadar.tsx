import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, MapPin, AlertCircle, Loader2 } from 'lucide-react';
import { fetchRadarAggregate } from '../utils/api';

const scamTypeLabels: Record<string, string> = {
  phishing: 'Phishing',
  lottery: 'Lottery',
  spoofing: 'Spoofing',
  investment: 'Investment',
  impersonation: 'Authority',
  safe: 'Safe'
};

export function CommunityRadar({ seniorMode }: { seniorMode: boolean }) {
  const [rawDistricts, setRawDistricts] = useState<any[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const data = await fetchRadarAggregate();
        // Based on your message, your backend returns: { "districts": [...] }
        setRawDistricts(data.districts || []);
      } catch (error) {
        console.error("Radar Load Error:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  if (isLoading) return (
    <div className="flex flex-col items-center justify-center h-96">
      <Loader2 className="animate-spin h-10 w-10 text-blue-500 mb-4" />
      <p className="text-muted-foreground">Fetching Regional Threat Data...</p>
    </div>
  );

  // --- Data Transformation Logic ---
  
  // 1. Process data for the Bar Chart
  const getChartData = () => {
    const typeTotals: Record<string, number> = {};
    
    const districtsToProcess = selectedDistrict === 'all' 
      ? rawDistricts 
      : rawDistricts.filter(d => d.district === selectedDistrict);

    districtsToProcess.forEach(d => {
      Object.entries(d.scam_type_counts).forEach(([type, count]) => {
        typeTotals[type] = (typeTotals[type] || 0) + (count as number);
      });
    });

    return Object.entries(typeTotals).map(([name, reports]) => ({
      name: scamTypeLabels[name] || name,
      reports
    }));
  };

  const chartData = getChartData();

  return (
    <div className="space-y-6 min-h-[60vh]">
      <Card className="border-none shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
        <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 shrink-0 text-blue-600" />
            <div>
              <CardTitle className="text-2xl">Community Threat Radar</CardTitle>
              <CardDescription>Live data for {selectedDistrict === 'all' ? 'All Districts' : selectedDistrict}</CardDescription>
            </div>
          </div>
          
          <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
            <SelectTrigger className="w-48 bg-white border-blue-200">
              <SelectValue placeholder="Select District" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Districts</SelectItem>
              {rawDistricts.map((d, i) => (
                <SelectItem key={i} value={d.district}>{d.district}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-md">
          <CardHeader><CardTitle className="flex items-center gap-2"><AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
Scam Type Distribution</CardTitle></CardHeader>
          <CardContent className="h-72">
  {!seniorMode ? (
    chartData.length > 0 ? (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" fontSize={12} />
          <YAxis fontSize={12} />
          <Tooltip />
          <Bar dataKey="reports" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    ) : (
      <p className="text-center py-20 text-muted-foreground italic">
        No data found.
      </p>
    )
  ) : (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <p className="text-lg font-semibold mb-2">
        ⚠️ Scam activity summary
      </p>
      <p className="text-base">
        This section normally shows charts and numbers.
      </p>
      <p className="text-base mt-2 text-muted-foreground">
        More reports mean more scam messages were noticed.
      </p>
      <p className="text-base mt-2 text-muted-foreground">
        Ask a trusted family member if you are unsure.
      </p>
    </div>
  )}
</CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader><CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 shrink-0 text-orange-500" />Hotspots</CardTitle></CardHeader>
          <CardContent className="space-y-3">
  {!seniorMode ? (
    rawDistricts.length > 0 ? rawDistricts.map((d, i) => (
      <div key={i} className="flex justify-between items-center p-4 border rounded-xl hover:bg-slate-50 transition-colors">
        <div>
          <p className="font-bold text-slate-800">{d.district}</p>
          <p className="text-xs text-muted-foreground">
            Avg Risk: {d.average_risk_score}%
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Badge variant={d.average_risk_score > 70 ? "destructive" : "default"}>
            {d.total_reports} Reports
          </Badge>
          {d.flags?.map((f: string, fi: number) => (
            <span key={fi} className="text-[10px] text-red-600 font-medium">
              ⚠️ {f}
            </span>
          ))}
        </div>
      </div>
    )) : (
      <div className="flex flex-col items-center justify-center h-72 text-center">
        <p className="text-lg font-semibold">📡 Community data is building</p>
        <p className="text-sm text-muted-foreground mt-2">
          Scam reports will appear here as users analyze messages.
        </p>
      </div>
    )
  ) : (
    <div className="p-6 text-center">
      <p className="text-lg font-semibold mb-2">
        📍 Areas with more scam reports
      </p>
      <p className="text-base">
        Some districts have reported more scam messages recently.
      </p>
      <p className="text-base mt-2 text-muted-foreground">
        This information helps people stay alert, not panic.
      </p>
    </div>
  )}
</CardContent>
        </Card>
      </div>
    </div>
  );
}