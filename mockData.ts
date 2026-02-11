
import { Document } from './types';

export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Quy định quản lý tài chính 2024',
    type: 'Công văn',
    source: 'Sở Giao dịch chứng khoán',
    docNumber: 'CV22001/SGDCK',
    date: '17/11/2023',
    urgentLevel: 'Bình thường',
    securityLevel: 'Cao',
    summary: 'Sửa đổi, bổ sung một số điều của Nghị định số 37/2015/NĐ-CP ngày 22 tháng 4 năm 2015...',
    status: 'Chờ xử lý',
    unit: 'Phòng Tài chính',
    pages: 10,
    author: 'Nguyễn Thành Nam'
  },
  {
    id: '2',
    title: 'Báo cáo chiến dịch Marketing quý 1',
    type: 'Báo cáo',
    source: 'Cục Thuế TP.HCM',
    docNumber: 'BC-2024/01',
    date: '15/01/2024',
    urgentLevel: 'Khẩn',
    securityLevel: 'Trung bình',
    summary: 'Tổng kết các hoạt động quảng bá và chi phí marketing cho các dự án trọng điểm đầu năm.',
    status: 'Đã xử lý',
    unit: 'Phòng Marketing',
    pages: 25,
    author: 'Trần Thị Thu Hà'
  },
  {
    id: '3',
    title: 'Thông báo nghỉ lễ 30/4 - 1/5',
    type: 'Thông báo',
    source: 'Công ty Cổ phần Lạc Việt',
    docNumber: 'TB-NS/05',
    date: '20/04/2024',
    urgentLevel: 'Hỏa tốc',
    securityLevel: 'Thấp',
    summary: 'Lịch nghỉ lễ chính thức và phân công trực ban cho các phòng ban kỹ thuật.',
    status: 'Quá hạn',
    unit: 'Phòng Nhân sự',
    pages: 2,
    author: 'Lê Văn Tám'
  }
];
