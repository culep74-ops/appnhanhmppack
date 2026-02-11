
import React, { useState } from 'react';
import { Search, Filter, Plus, ChevronRight, FileText, User, MessageCircle, CheckCircle, Save, Calendar, Clock, MapPin, Tag, Flag, Shield } from 'lucide-react';
import { mockDocuments } from '../mockData';
import { Document, TabMode } from '../types';

export const ManagementView: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<Document>(mockDocuments[0]);
  const [activeTab, setActiveTab] = useState<TabMode>(TabMode.DETAIL);

  return (
    <div className="flex flex-1 h-full overflow-hidden bg-white">
      {/* Cột 2: HỒ SƠ (List) */}
      <section className="w-full md:w-80 lg:w-96 border-r border-gray-200 flex flex-col h-full bg-gray-50/50">
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">Công văn đến</h2>
            <button className="p-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors">
              <Plus size={18} />
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Tìm kiếm..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium whitespace-nowrap">Chờ xử lý</button>
            <button className="px-3 py-1.5 bg-gray-200 text-gray-600 rounded-full text-xs font-medium whitespace-nowrap">Hôm nay</button>
            <button className="px-3 py-1.5 bg-gray-200 text-gray-600 rounded-full text-xs font-medium whitespace-nowrap">Đã duyệt</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          {mockDocuments.map((doc) => (
            <div 
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              className={`p-3 rounded-xl mb-2 cursor-pointer transition-all border ${
                selectedDoc.id === doc.id 
                  ? 'bg-white border-blue-200 shadow-sm ring-1 ring-blue-100' 
                  : 'border-transparent hover:bg-white hover:border-gray-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  doc.urgentLevel === 'Khẩn' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  <FileText size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{doc.type}</span>
                    <span className="text-[10px] text-gray-400">{doc.date}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-gray-800 truncate mb-1">{doc.title}</h4>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{doc.summary}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center text-[8px] font-bold text-white uppercase">
                      {doc.author.charAt(0)}
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">{doc.author}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cột 3: Chi tiết nội dung (Detail) */}
      <section className="flex-1 flex flex-col h-full bg-white overflow-hidden">
        {/* Fixed Tabs */}
        <div className="border-b border-gray-200 px-6 flex items-center justify-between shrink-0 bg-white">
          <div className="flex">
            {[
              { id: TabMode.OVERVIEW, label: 'Tổng quan', icon: Calendar },
              { id: TabMode.DETAIL, label: 'Chi tiết', icon: FileText },
              { id: TabMode.CHAT, label: 'Chat online', icon: MessageCircle },
              { id: TabMode.APPROVE, label: 'Duyệt & Lưu', icon: CheckCircle },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all relative ${
                  activeTab === tab.id ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
                )}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-2">
             <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors">
                <Plus size={14} /> Thêm mới
             </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-white">
          {activeTab === TabMode.DETAIL && <DocumentDetailForm doc={selectedDoc} />}
          {activeTab === TabMode.OVERVIEW && <OverviewView doc={selectedDoc} />}
          {activeTab === TabMode.CHAT && <ChatView doc={selectedDoc} />}
          {activeTab === TabMode.APPROVE && <ApproveView doc={selectedDoc} />}
        </div>
      </section>
    </div>
  );
};

// Helper Components
const DocumentDetailForm: React.FC<{ doc: Document }> = ({ doc }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <FileText className="text-blue-600" size={24} />
          </div>
          <div>
            <h3 className="font-bold text-gray-800">{doc.docNumber}</h3>
            <p className="text-sm text-gray-500">{doc.date}</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md font-semibold text-sm">
          Chọn file
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="block">
            <span className="text-xs font-bold text-gray-400 uppercase">Đơn vị / Phòng ban</span>
            <select className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm focus:border-blue-500 focus:ring-blue-500">
              <option>{doc.unit}</option>
              <option>Phòng Kỹ thuật</option>
              <option>Phòng Công nghệ</option>
            </select>
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase">Phân loại</span>
              <input type="text" defaultValue={doc.type} className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase">Nguồn văn bản</span>
              <input type="text" defaultValue={doc.source} className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm" />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-bold text-gray-400 uppercase">Số văn bản</span>
            <input type="text" defaultValue={doc.docNumber} className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm" />
          </label>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-xs font-bold text-gray-400 uppercase">Mức độ khẩn</span>
            <div className="flex gap-2 mt-1">
              {['Bình thường', 'Khẩn', 'Hỏa tốc'].map(level => (
                <button 
                  key={level}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                    doc.urgentLevel === level ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </label>

          <label className="block">
            <span className="text-xs font-bold text-gray-400 uppercase">Cấp bảo mật</span>
            <select className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm">
              <option>Thấp</option>
              <option selected={doc.securityLevel === 'Trung bình'}>Trung bình</option>
              <option selected={doc.securityLevel === 'Cao'}>Cao</option>
            </select>
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase">Người chịu trách nhiệm</span>
              <input type="text" defaultValue={doc.author} className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-gray-400 uppercase">Số trang</span>
              <input type="number" defaultValue={doc.pages} className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm" />
            </label>
          </div>
        </div>
      </div>

      <label className="block">
        <span className="text-xs font-bold text-gray-400 uppercase">Trích yếu</span>
        <textarea rows={4} defaultValue={doc.summary} className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-2 text-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
      </label>

      <div className="flex justify-end gap-3 pt-4">
        <button className="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">Hủy bỏ</button>
        <button className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Save size={18} /> Lưu hồ sơ
        </button>
      </div>
    </div>
  );
};

const OverviewView: React.FC<{ doc: Document }> = ({ doc }) => (
  <div className="max-w-4xl mx-auto space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3 text-blue-600">
          <Clock size={20} />
          <h4 className="font-bold">Tiến độ</h4>
        </div>
        <div className="relative pt-1">
          <div className="flex mb-2 items-center justify-between">
            <div>
              <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-100">Đang xử lý</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-semibold inline-block text-blue-600">65%</span>
            </div>
          </div>
          <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-100">
            <div style={{ width: "65%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600"></div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
         <div className="flex items-center gap-3 text-red-600">
          <Flag size={20} />
          <h4 className="font-bold">Độ khẩn</h4>
        </div>
        <p className="text-2xl font-bold text-gray-800">{doc.urgentLevel}</p>
        <p className="text-xs text-gray-500">Hạn chót: 30/04/2024</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
         <div className="flex items-center gap-3 text-indigo-600">
          <Shield size={20} />
          <h4 className="font-bold">Bảo mật</h4>
        </div>
        <p className="text-2xl font-bold text-gray-800">{doc.securityLevel}</p>
        <p className="text-xs text-gray-500">Phân quyền: Cấp quản lý</p>
      </div>
    </div>

    <div className="bg-gray-50 p-6 rounded-2xl space-y-4">
      <h4 className="font-bold text-gray-700">Lịch sử cập nhật</h4>
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
              <User size={14} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">Admin đã cập nhật trạng thái</p>
              <p className="text-xs text-gray-500">Vừa xong • Chỉnh sửa thông tin trích yếu</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ChatView: React.FC<{ doc: Document }> = () => {
  const [msg, setMsg] = useState("");
  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto">
      <div className="flex-1 space-y-4 overflow-y-auto pb-4">
        <div className="flex justify-start">
          <div className="bg-gray-100 p-3 rounded-2xl max-w-[80%]">
            <p className="text-sm text-gray-800">Chào bạn, hồ sơ này cần bổ sung thêm bản scan gốc không?</p>
            <span className="text-[10px] text-gray-400 mt-1 block">08:30 AM</span>
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-blue-600 p-3 rounded-2xl max-w-[80%] text-white">
            <p className="text-sm">Tôi đã upload đầy đủ các file đính kèm rồi nhé.</p>
            <span className="text-[10px] text-blue-200 mt-1 block">08:45 AM</span>
          </div>
        </div>
      </div>
      <div className="pt-4 border-t border-gray-100">
        <div className="flex gap-2">
          <input 
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            type="text" 
            placeholder="Nhập tin nhắn thảo luận..." 
            className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button className="p-2 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ApproveView: React.FC<{ doc: Document }> = () => (
  <div className="max-w-2xl mx-auto text-center space-y-6 py-10">
    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
      <CheckCircle size={40} />
    </div>
    <h3 className="text-2xl font-bold text-gray-800">Duyệt hồ sơ văn bản</h3>
    <p className="text-gray-500">Xác nhận rằng tất cả thông tin đã chính xác và sẵn sàng để lưu kho/chuyển tiếp.</p>
    
    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
      <button className="px-10 py-3 bg-red-100 text-red-600 rounded-xl font-bold transition-all hover:bg-red-200">Từ chối</button>
      <button className="px-10 py-3 bg-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-green-700 transition-all">Phê duyệt & Lưu</button>
    </div>
  </div>
);
