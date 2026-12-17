// Kirgan foydalanuvchi uchun umumiy qolip: header va ichki sahifa.
// Token bo'lmasa /login ga yuboradi (token tekshiruvi faqat shu yerda).
import {useContext, useEffect, useState} from "react";
import {Navigate, NavLink, Outlet, useNavigate} from "react-router";
import {api, getToken, removeToken} from "../api.ts";
import {AuthContext, type User} from "../contexts/AuthContext.ts";

const links = [
  {to: '/', label: 'Bosh sahifa'},
  {to: '/search', label: 'Qidiruv'},
  {to: '/lists', label: "So'zlar ro'yxati"},
];

export default function MainLayout() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const token = getToken();

  useEffect(() => {
    if (!token) return;
    api.get<User>('/auth/me').then((response) => setUser(response.data));
  }, [token]);

  function logout() {
    removeToken();
    navigate('/login');
  }

  if (!token) {
    return <Navigate to="/login" replace/>;
  }

  return <AuthContext value={{user, logout}}>
    <div className="min-h-screen bg-[#F4F1EA] font-sans text-[#15151A]">
      <Header/>
      <Outlet/>
    </div>
  </AuthContext>
}

function Header() {
  const {user, logout} = useContext(AuthContext);

  return <header className="border-b border-[rgba(21,21,26,.14)]">
    <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-7 gap-y-[10px] px-4 py-[14px] md:px-8">
      <NavLink to="/" className="flex items-center gap-[10px] text-[#15151A]">
        <span className="size-[30px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff,#D9D4C6_30%,#4A4A52_78%,#15151A)]"></span>
        <span className="font-serif text-[27px] tracking-[-0.01em]">Tilmoch</span>
      </NavLink>
      <nav className="order-3 flex w-full flex-wrap gap-[2px] text-[15px] font-bold md:order-none md:w-auto md:flex-1">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end
                   className={({isActive}) => `rounded-[10px] px-[14px] py-[10px] ${isActive ? 'bg-[#15151A] text-[#F4F1EA]' : 'bp-nav text-[#15151A]'}`}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-4 text-[14.5px] font-bold">
        {user && user.role !== 'STUDENT' && <NavLink to="/admin" className="bp-l text-[#15151A] underline underline-offset-4">Admin panel</NavLink>}
        {user && <span className="hidden sm:inline">{user.firstName} {user.lastName}</span>}
        <button type="button" onClick={logout}
                className="bp-out h-[40px] cursor-pointer rounded-[10px] border-[1.5px] border-[#15151A] bg-transparent px-4 text-[14px] font-bold text-[#15151A]">
          Chiqish
        </button>
      </div>
    </div>
  </header>
}
