import { BarChart3, TrendingUp, PieChart, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart as RePieChart, Pie, Cell, LineChart, Line } from "recharts";

const barData = [
  { name: "Python", value: 65 },
  { name: "SQL", value: 60 },
  { name: "Excel", value: 80 },
  { name: "Sheets", value: 75 },
  { name: "Git", value: 55 },
];

const pieData = [
  { name: "Data Analysis", value: 35 },
  { name: "Visualization", value: 25 },
  { name: "Preprocessing", value: 25 },
  { name: "ML Basics", value: 15 },
];

const lineData = [
  { month: "Jan", growth: 20 },
  { month: "Feb", growth: 35 },
  { month: "Mar", growth: 45 },
  { month: "Apr", growth: 55 },
  { month: "May", growth: 70 },
  { month: "Jun", growth: 85 },
];

const COLORS = [
  "hsl(168, 55%, 38%)",
  "hsl(24, 80%, 58%)",
  "hsl(220, 25%, 30%)",
  "hsl(280, 45%, 55%)",
];

const DashboardSection = () => {
  return (
    <section id="dashboard" className="py-24 bg-card/50">
      <div className="section-container">
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Dashboard</span>
        </div>
        <h2 className="section-heading">Data at a Glance</h2>
        <p className="section-subheading">A snapshot of my skills and growth trajectory.</p>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: BarChart3, label: "Projects", value: "4+", change: "+2 this year" },
            { icon: TrendingUp, label: "Skills", value: "5+", change: "Growing" },
            { icon: PieChart, label: "Focus Areas", value: "4", change: "Data-centric" },
            { icon: Activity, label: "GitHub Repos", value: "4+", change: "Active" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card text-center">
                <Icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold font-heading">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xs text-primary mt-1">{stat.change}</p>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Bar chart */}
          <div className="glass-card">
            <h3 className="font-heading font-semibold mb-4 text-sm">Skill Proficiency</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 12%, 88%)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Bar dataKey="value" fill="hsl(168, 55%, 38%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="glass-card">
            <h3 className="font-heading font-semibold mb-4 text-sm">Focus Areas</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </RePieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-2">
              {pieData.map((entry, i) => (
                <span key={entry.name} className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  {entry.name}
                </span>
              ))}
            </div>
          </div>

          {/* Line chart */}
          <div className="glass-card">
            <h3 className="font-heading font-semibold mb-4 text-sm">Learning Growth</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 12%, 88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="growth" stroke="hsl(24, 80%, 58%)" strokeWidth={2} dot={{ fill: "hsl(24, 80%, 58%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
