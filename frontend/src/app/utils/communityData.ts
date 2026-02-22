import { CommunityReport, ThreatTrend, ScamType } from '../types/scam';

// Mock community data - in a real app, this would come from a backend
export function generateMockCommunityReports(): CommunityReport[] {
  const districts = ['Central', 'North', 'South', 'East', 'West', 'Northeast', 'Southeast', 'Northwest', 'Southwest'];
  const scamTypes: ScamType[] = ['phishing', 'investment', 'impersonation', 'romance', 'tech-support', 'lottery', 'loan', 'package-delivery', 'job-scam'];
  
  const reports: CommunityReport[] = [];
  const now = new Date();
  
  // Generate 100 reports over the last 30 days
  for (let i = 0; i < 100; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const timestamp = new Date(now);
    timestamp.setDate(timestamp.getDate() - daysAgo);
    
    reports.push({
      id: `report-${i}`,
      scamType: scamTypes[Math.floor(Math.random() * scamTypes.length)],
      district: districts[Math.floor(Math.random() * districts.length)],
      timestamp,
      riskScore: 50 + Math.floor(Math.random() * 50)
    });
  }
  
  return reports;
}

export function analyzeThreatTrends(reports: CommunityReport[]): ThreatTrend[] {
  const trendMap = new Map<ScamType, { count: number; totalRisk: number; districts: Set<string> }>();
  
  reports.forEach(report => {
    if (!trendMap.has(report.scamType)) {
      trendMap.set(report.scamType, {
        count: 0,
        totalRisk: 0,
        districts: new Set()
      });
    }
    
    const trend = trendMap.get(report.scamType)!;
    trend.count++;
    trend.totalRisk += report.riskScore;
    trend.districts.add(report.district);
  });
  
  const trends: ThreatTrend[] = [];
  trendMap.forEach((data, scamType) => {
    trends.push({
      scamType,
      count: data.count,
      avgRiskScore: Math.round(data.totalRisk / data.count),
      districts: Array.from(data.districts)
    });
  });
  
  return trends.sort((a, b) => b.count - a.count);
}

export function getDistrictStats(reports: CommunityReport[]) {
  const districtMap = new Map<string, { count: number; scamTypes: Set<ScamType> }>();
  
  reports.forEach(report => {
    if (!districtMap.has(report.district)) {
      districtMap.set(report.district, {
        count: 0,
        scamTypes: new Set()
      });
    }
    
    const stats = districtMap.get(report.district)!;
    stats.count++;
    stats.scamTypes.add(report.scamType);
  });
  
  return Array.from(districtMap.entries()).map(([district, data]) => ({
    district,
    count: data.count,
    scamTypesCount: data.scamTypes.size
  })).sort((a, b) => b.count - a.count);
}
