// Foydalanuvchi roli ruxsat berilganlar ichida bo'lmasa boshqa sahifaga qaytaradi.
import {useContext, type ReactNode} from "react";
import {Navigate} from "react-router";
import {AuthContext} from "../../common/contexts/AuthContext.ts";

interface Props {
  roles: string[];
  redirectTo: string;
  children: ReactNode;
}

export default function RequireRole({roles, redirectTo, children}: Props) {
  const {user} = useContext(AuthContext);

  if (!user) {
    return <p className="m-0 p-10 text-[16px] font-bold text-[#4A4A52]">Yuklanmoqda...</p>;
  }
  if (!roles.includes(user.role)) {
    return <Navigate to={redirectTo} replace/>;
  }
  return children;
}
