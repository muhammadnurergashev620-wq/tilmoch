// "Umumiy ko'rinish": raqamlar, tezkor tugmalar, lug'atlar, foydalanuvchilar, oxirgi so'zlar va huquqlar jadvali.
// Foydalanuvchilarga oid qismlar faqat ADMIN (va SUPERADMIN) ga ko'rinadi.
import {useContext} from "react";
import {AuthContext} from "../../common/contexts/AuthContext.ts";
import {isAdmin} from "../roles.ts";
import PageTitle from "../ui/PageTitle.tsx";
import StatCards from "../overview/StatCards.tsx";
import QuickActions from "../overview/QuickActions.tsx";
import DictionaryBars from "../overview/DictionaryBars.tsx";
import RoleBars from "../overview/RoleBars.tsx";
import LatestWords from "../overview/LatestWords.tsx";
import AccessTable from "../overview/AccessTable.tsx";

export default function AdminOverviewPage() {
  const {user} = useContext(AuthContext);
  const canSeeUsers = user !== null && isAdmin(user.role);

  return <>
    <PageTitle title="Umumiy ko'rinish" text="Lug'at holati, tezkor amallar va rollarning huquqlari bir joyda."/>
    <StatCards canSeeUsers={canSeeUsers}/>
    <QuickActions canSeeUsers={canSeeUsers}/>
    <div className="flex flex-wrap items-start gap-7">
      <DictionaryBars/>
      {canSeeUsers && <RoleBars/>}
    </div>
    <LatestWords/>
    <AccessTable/>
  </>
}
