// "Rollar va ruxsatlar" sahifasi (faqat ADMIN): ikki bo'lim — rollar va ruxsatlar katalogi.
import {useState} from "react";
import PageTitle from "../ui/PageTitle.tsx";
import Chip from "../ui/Chip.tsx";
import RolesTab from "../roles/RolesTab.tsx";
import PermissionCatalog from "../roles/PermissionCatalog.tsx";

export default function AdminRolesPage() {
  const [isCatalog, setIsCatalog] = useState(false);

  return <>
    <PageTitle title="Rollar va ruxsatlar" text="Kim nimani qila olishini shu yerda belgilaysiz. Bu bo'lim faqat ADMIN uchun."/>
    <div className="flex flex-wrap items-center gap-2">
      <Chip isActive={!isCatalog} onClick={() => setIsCatalog(false)}>Rollar</Chip>
      <Chip isActive={isCatalog} onClick={() => setIsCatalog(true)}>Ruxsatlar katalogi</Chip>
    </div>
    {isCatalog ? <PermissionCatalog/> : <RolesTab/>}
  </>
}
