'use client';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    Building2,
    Users,
    CreditCard,
    TrendingUp,
    DollarSign,
    Activity
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { useGlobalAnalytics } from '@/lib/hooks/useAnalytics';
import { Loader2 } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function AdminStatsPage() {
    const { data: stats, isLoading } = useGlobalAnalytics();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    // Mock data if backend not ready
    const mockData = {
        totalSchools: 156,
        totalUsers: 12500,
        activeSubscriptions: 142,
        monthlyRevenue: 24500,
        schoolsGrowth: [
            { name: 'Jan', schools: 120 },
            { name: 'Feb', schools: 132 },
            { name: 'Mar', schools: 145 },
            { name: 'Apr', schools: 150 },
            { name: 'May', schools: 156 },
        ],
        revenueGrowth: [
            { name: 'Jan', revenue: 18000 },
            { name: 'Feb', revenue: 21000 },
            { name: 'Mar', revenue: 22500 },
            { name: 'Apr', revenue: 23800 },
            { name: 'May', revenue: 24500 },
        ],
        subscriptionDistribution: [
            { name: 'Free', value: 45 },
            { name: 'Pro', value: 40 },
            { name: 'Enterprise', value: 15 },
        ]
    };

    const displayData = stats || mockData;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    System Statistics
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Detailed analytics and system performance metrics
                </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Schools"
                    value={displayData.totalSchools}
                    icon={Building2}
                    trend={{ value: 12, isPositive: true }}
                    color="blue"
                    delay={0.1}
                />
                <StatCard
                    title="Total Users"
                    value={displayData.totalUsers.toLocaleString()}
                    icon={Users}
                    trend={{ value: 8, isPositive: true }}
                    color="purple"
                    delay={0.2}
                />
                <StatCard
                    title="Active Subscriptions"
                    value={displayData.activeSubscriptions}
                    icon={CreditCard}
                    color="green"
                    delay={0.3}
                />
                <StatCard
                    title="Monthly Revenue"
                    value={`$${displayData.monthlyRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    trend={{ value: 15, isPositive: true }}
                    color="orange"
                    delay={0.4}
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* School Growth Chart */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                        School Growth
                    </h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={displayData.schoolsGrowth}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                                <XAxis dataKey="name" stroke="#6B7280" />
                                <YAxis stroke="#6B7280" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                        borderRadius: '8px',
                                        border: 'none',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="schools"
                                    stroke="#2563EB"
                                    strokeWidth={3}
                                    dot={{ fill: '#2563EB', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Revenue Growth Chart */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-green-600" />
                        Revenue Trends
                    </h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={displayData.revenueGrowth}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                                <XAxis dataKey="name" stroke="#6B7280" />
                                <YAxis stroke="#6B7280" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                        borderRadius: '8px',
                                        border: 'none',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                    }}
                                />
                                <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Subscription Distribution */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm lg:col-span-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                        <Activity className="h-5 w-5 text-purple-600" />
                        Subscription Distribution
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={displayData.subscriptionDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {displayData.subscriptionDistribution.map((entry: any, index: number) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-4">
                            {displayData.subscriptionDistribution.map((entry: any, index: number) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-4 h-4 rounded-full"
                                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                        />
                                        <span className="font-medium text-gray-900 dark:text-white">{entry.name}</span>
                                    </div>
                                    <span className="text-gray-600 dark:text-gray-400 font-semibold">{entry.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
