// Ro'yxatdagi so'zning holat tugmasi. Bosilganda: Yangi → O'rganilmoqda → Bilaman → Yangi (PUT /progress/:wordId).
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Progress, Status} from "../types.ts";

const nextStatus = {new: 'learning', learning: 'mastered', mastered: 'new'} as const;
const statusLabel = {new: 'Yangi', learning: "O'rganilmoqda", mastered: 'Bilaman'};
const statusColor = {new: 'bg-transparent text-[#15151A]', learning: 'bg-[#F0D98B] text-[#15151A]', mastered: 'bg-[#15151A] text-[#F4F1EA]'};

export default function StatusButton({wordId, onChanged}: { wordId: number, onChanged: () => void }) {
  const [status, setStatus] = useState<Status>('new');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<Progress>(`/progress/${wordId}`).then((response) => setStatus(response.data.status)).catch(() => setStatus('new'));
  }, [wordId]);

  async function changeStatus() {
    try {
      await api.put(`/progress/${wordId}`, {status: nextStatus[status]});
      setStatus(nextStatus[status]);
      onChanged();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  return <button type="button" onClick={changeStatus} title={errorText}
                 className={`h-[42px] min-w-[132px] flex-none cursor-pointer rounded-full border-[1.5px] border-[#15151A] px-4 text-[14px] font-extrabold ${statusColor[status]}`}>
    {errorText ? 'Xato' : statusLabel[status]}
  </button>
}
