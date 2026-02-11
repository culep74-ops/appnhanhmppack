
export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  MANAGEMENT = 'MANAGEMENT',
}

export enum TabMode {
  OVERVIEW = 'OVERVIEW',
  DETAIL = 'DETAIL',
  CHAT = 'CHAT',
  APPROVE = 'APPROVE'
}

export interface Document {
  id: string;
  title: string;
  type: string;
  source: string;
  docNumber: string;
  date: string;
  urgentLevel: 'Bình thường' | 'Khẩn' | 'Hỏa tốc';
  securityLevel: 'Thấp' | 'Trung bình' | 'Cao';
  summary: string;
  status: 'Chờ xử lý' | 'Đã xử lý' | 'Quá hạn';
  unit: string;
  pages: number;
  author: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}
