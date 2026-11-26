import { api, group } from './client';

const query = (params) => ({ params });

export const courseApi = {
  list: (params = {}) => api.get('/QuanLyKhoaHoc/LayDanhSachKhoaHoc', query({ MaNhom: group, ...params })),
  paged: (params = {}) => api.get('/QuanLyKhoaHoc/LayDanhSachKhoaHoc_PhanTrang', query({ MaNhom: group, ...params })),
  categories: () => api.get('/QuanLyKhoaHoc/LayDanhMucKhoaHoc'),
  byCategory: (maDanhMuc) => api.get('/QuanLyKhoaHoc/LayKhoaHocTheoDanhMuc', query({ maDanhMuc, MaNhom: group })),
  detail: (maKhoaHoc) => api.get('/QuanLyKhoaHoc/LayThongTinKhoaHoc', query({ maKhoaHoc })),
  add: (data) => api.post('/QuanLyKhoaHoc/ThemKhoaHoc', data),
  update: (data) => api.put('/QuanLyKhoaHoc/CapNhatKhoaHoc', data),
  remove: (maKhoaHoc) => api.delete('/QuanLyKhoaHoc/XoaKhoaHoc', query({ maKhoaHoc })),
  enroll: (data) => api.post('/QuanLyKhoaHoc/GhiDanhKhoaHoc', data),
  requestEnrollment: (data) => api.post('/QuanLyKhoaHoc/DangKyKhoaHoc', data),
  cancel: (data) => api.post('/QuanLyKhoaHoc/HuyGhiDanh', data),
  upload: (formData) => api.post('/QuanLyKhoaHoc/UploadHinhAnhKhoaHoc', formData),
  students: (maKhoaHoc) => api.get('/QuanLyKhoaHoc/LayThongTinHocVienKhoaHoc', query({ maKhoaHoc })),
};

export const userApi = {
  login: (data) => api.post('/QuanLyNguoiDung/DangNhap', data),
  register: (data) => api.post('/QuanLyNguoiDung/DangKy', data),
  types: () => api.get('/QuanLyNguoiDung/LayDanhSachLoaiNguoiDung'),
  list: () => api.get('/QuanLyNguoiDung/LayDanhSachNguoiDung', query({ MaNhom: group })),
  paged: (params = {}) => api.get('/QuanLyNguoiDung/LayDanhSachNguoiDung_PhanTrang', query({ MaNhom: group, ...params })),
  search: (keyword) => api.get('/QuanLyNguoiDung/TimKiemNguoiDung', query({ tuKhoa: keyword, MaNhom: group })),
  profile: (taiKhoan) => api.post('/QuanLyNguoiDung/ThongTinTaiKhoan', { TaiKhoan: taiKhoan }),
  add: (data) => api.post('/QuanLyNguoiDung/ThemNguoiDung', data),
  update: (data) => api.put('/QuanLyNguoiDung/CapNhatThongTinNguoiDung', data),
  remove: (taiKhoan) => api.delete('/QuanLyNguoiDung/XoaNguoiDung', query({ TaiKhoan: taiKhoan })),
  pendingCourses: (taiKhoan) => api.post('/QuanLyNguoiDung/LayDanhSachKhoaHocChoXetDuyet', { TaiKhoan: taiKhoan }),
  approvedCourses: (taiKhoan) => api.post('/QuanLyNguoiDung/LayDanhSachKhoaHocDaXetDuyet', { TaiKhoan: taiKhoan }),
  coursesNotEnrolled: (taiKhoan) => api.post('/QuanLyNguoiDung/LayDanhSachKhoaHocChuaGhiDanh', { TaiKhoan: taiKhoan }),
  usersNotEnrolled: (maKhoaHoc) => api.post('/QuanLyNguoiDung/LayDanhSachNguoiDungChuaGhiDanh', { MaKhoaHoc: maKhoaHoc }),
  pendingStudents: (maKhoaHoc) => api.post('/QuanLyNguoiDung/LayDanhSachHocVienChoXetDuyet', { MaKhoaHoc: maKhoaHoc }),
  enrolledStudents: (maKhoaHoc) => api.post('/QuanLyNguoiDung/LayDanhSachHocVienKhoaHoc', { MaKhoaHoc: maKhoaHoc }),
};
