// Ruxsatlar katalogidagi bitta qator: resurs, amal, tavsif, cheklov va o'chirish.
import type {Permission} from "../types.ts";
import DeleteButton from "../ui/DeleteButton.tsx";

export default function PermissionRow({permission, onRemove}: { permission: Permission, onRemove: () => Promise<void> }) {
  const limit = permission.isTeacherOnly ? "Faqat o'qituvchi" : permission.isStudentOnly ? 'Faqat talaba' : 'Hamma uchun';
  const color = permission.isTeacherOnly ? 'bg-[#AFC8E6]' : permission.isStudentOnly ? 'bg-[#BFD1B8]' : '';

  return <div className="bp-row flex min-w-[720px] items-center border-b border-[rgba(21,21,26,.14)]">
    <span className="flex-[1.2] px-5 py-[14px] text-[15px] font-extrabold">{permission.resource}</span>
    <span className="flex-1 px-3 py-[14px] text-[14.5px] font-bold">{permission.action}</span>
    <span className="flex-[2] px-3 py-[14px] text-[14px] font-semibold text-[#4A4A52]">{permission.description || '—'}</span>
    <span className="flex-[1.2] px-3 py-[14px]"><span className={`rounded-full border-[1.5px] border-[#15151A] px-3 py-[5px] text-[12px] font-extrabold ${color}`}>{limit}</span></span>
    <span className="flex flex-[0_0_220px] justify-end px-3 py-[10px]"><DeleteButton onConfirm={onRemove}/></span>
  </div>
}
