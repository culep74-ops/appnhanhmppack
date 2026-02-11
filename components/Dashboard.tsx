
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Calendar, Bell, Home, User, MessageCircle } from 'lucide-react';

const lineData = [
  { name: '1', p1: 20, p2: 40, p3: 60 },
  { name: '5', p1: 25, p2: 35, p3: 45 },
  { name: '10', p1: 45, p2: 50, p3: 35 },
  { name: '15', p1: 40, p2: 65, p3: 55 },
  { name: '20', p1: 30, p2: 70, p3: 65 },
  { name: '25', p1: 50, p2: 80, p3: 75 },
  { name: '30', p1: 45, p2: 85, p3: 80 },
];

const barData = [
  { name: 'UBND Thành phố', value: 95 },
  { name: 'Cục Thuế TP', value: 80 },
  { name: 'Sở Giao dịch', value: 70 },
  { name: 'Đảng bộ', value: 60 },
  { name: 'Công ty Điện', value: 50 },
];

const pieData = [
  { name: 'Đã xử lý', value: 30, color: '#3b82f6' },
  { name: 'Đang xử lý', value: 45, color: '#10b981' },
  { name: 'Chưa xử lý', value: 15, color: '#6366f1' },
  { name: 'Quá hạn', value: 10, color: '#ef4444' },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <Calendar size={20} />
          </div>
          <h1 className="text-xl font-bold text-gray-800">Chỉ số báo cáo</h1>
        </div>
        <div className="flex items-center gap-4 bg-white p-1 rounded-full shadow-sm border border-gray-100">
           <button className="p-2 text-gray-500 hover:text-blue-600"><MessageCircle size={20}/></button>
           <button className="p-2 text-gray-500 hover:text-blue-600"><Bell size={20}/></button>
           <button className="p-2 text-gray-500 hover:text-blue-600"><Home size={20}/></button>
           <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white shadow-sm flex items-center justify-center text-white text-xs font-bold uppercase">AD</div>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Chưa xử lý', value: 17, color: 'bg-blue-500', icon: '📄' },
          { label: 'Chờ duyệt', value: 0, color: 'bg-green-500', icon: '⭐' },
          { label: 'Quá hạn', value: 2, color: 'bg-orange-500', icon: '⏰' },
          { label: 'Khẩn', value: 3, color: 'bg-red-500', icon: '🚩' },
        ].map((card, i) => (
          <div key={i} className={`${card.color} text-white p-4 rounded-2xl shadow-lg relative overflow-hidden group transform hover:-translate-y-1 transition-all`}>
            <div className="relative z-10">
              <span className="text-sm opacity-80">{card.label}</span>
              <div className="text-3xl font-bold mt-1">{card.value}</div>
            </div>
            <div className="absolute right-[-10px] bottom-[-10px] text-5xl opacity-20 transform -rotate-12 group-hover:scale-110 transition-transform">
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-700 mb-6">Thống kê số lượng văn bản theo phòng</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="p1" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="p2" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="p3" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-700 mb-6">Top 10 đơn vị gửi/nhận</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'][index % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
            <h4 className="text-sm font-medium text-gray-500 mb-4">Trạng thái P{i}</h4>
            <div className="h-[120px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} innerRadius={35} outerRadius={50} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 text-xl font-bold text-gray-700">53 CV</div>
          </div>
        ))}
      </div>
    </div>
  );
};
