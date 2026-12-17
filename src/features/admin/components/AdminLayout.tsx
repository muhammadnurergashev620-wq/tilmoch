// Admin panel qolipi: chapda qora yon menyu, o'ngda sahifa.
// Token bo'lmasa /login ga, STUDENT bo'lsa saytga qaytaradi.
import {useEffect, useState} from "react";
import {Navigate, Outlet, useNavigate} from "react-router";
import {api, getToken, removeToken} from "../../common/api.ts";
import {AuthContext, type User} from "../../common/contexts/AuthContext.ts";
import {PANEL_ROLES} from "../roles.ts";
import RequireRole from "./RequireRole.tsx";
import AdminSidebar from "./AdminSidebar.tsx";

export default function AdminLayout() {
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
    <RequireRole roles={PANEL_ROLES} redirectTo="/">
      <div className="flex min-h-screen flex-wrap bg-[#F4F1EA] font-sans text-[#15151A]">
        <AdminSidebar/>
        <main className="flex min-w-0 flex-[999_1_560px] flex-col gap-7 px-4 pt-8 pb-16 md:px-10">
          <Outlet/>
        </main>
      </div>
    </RequireRole>
  </AuthContext>
}
