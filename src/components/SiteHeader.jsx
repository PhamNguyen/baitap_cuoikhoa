import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, GraduationCap, Menu, X, UserRound, LogOut, BookOpen } from 'lucide-react';
import { courseApi } from '../api/elearning';
import { getData } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';
export default function SiteHeader(){
 const {user,logout}=useAuth(), [cats,setCats]=useState([]),[term,setTerm]=useState(''),[open,setOpen]=useState(false),nav=useNavigate();
 useEffect(()=>{courseApi.categories().then(r=>setCats(getData(r))).catch(()=>{})},[]);
 const search=e=>{e.preventDefault(); if(term.trim()) nav(`/tim-kiem?tuKhoa=${encodeURIComponent(term)}`);};
 return <header className="site-header"><div className="container nav-wrap"><Link className="brand" to="/"><span className="brand-mark"><GraduationCap size={25}/></span><span>CYBER<span>SOFT</span><small>LEARNING ACADEMY</small></span></Link>
 <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button>
 <nav className={open?'main-nav show':'main-nav'}><NavLink to="/">Trang chủ</NavLink><div className="nav-dropdown"><span>Danh mục khóa học</span><div className="dropdown-menu">{cats.map(c=><Link key={c.maDanhMuc} to={`/danh-muc/${c.maDanhMuc}`}>{c.tenDanhMuc}</Link>)}</div></div><Link to="/khoa-hoc">Khóa học</Link></nav>
 <form className="nav-search" onSubmit={search}><input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Tìm khóa học..."/><button aria-label="Tìm kiếm"><Search size={18}/></button></form>
 <div className="nav-actions">{user?<div className="user-menu"><Link to="/tai-khoan" className="avatar">{(user.hoTen||user.taiKhoan||'U').slice(0,1).toUpperCase()}</Link><div className="user-pop"><b>{user.hoTen||user.taiKhoan}</b><Link to="/tai-khoan"><UserRound size={15}/> Tài khoản</Link><Link to="/khoa-hoc-cua-toi"><BookOpen size={15}/> Khóa học của tôi</Link>{user.maLoaiNguoiDung==='GV'&&<Link to="/admin">Quản trị</Link>}<button onClick={()=>{logout();nav('/')}}><LogOut size={15}/> Đăng xuất</button></div></div>:<><Link className="btn btn-ghost" to="/dang-nhap">Đăng nhập</Link><Link className="btn btn-primary" to="/dang-ky">Đăng ký</Link></>}</div></div></header>
}
