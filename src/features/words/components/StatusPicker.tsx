// O'rganish holati: Yangi / O'rganilmoqda / Bilaman. Bosilganda PUT /progress/:wordId yuboriladi.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Progress, Status} from "../../lists/types.ts";
import Chip from "../../search/components/Chip.tsx";

const statuses: { value: Status, label: string }[] = [
  {value: 'new', label: 'Yangi'},
  {value: 'learning', label: "O'rganilmoqda"},
  {value: 'mastered', label: 'Bilaman'},
];

export default function StatusPicker({wordId}: { wordId: number }) {
  const [status, setStatus] = useState<Status>('new');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<Progress>(`/progress/${wordId}`)
      .then((response) => setStatus(response.data.status))
      .catch(() => setStatus('new'));
  }, [wordId]);

  async function changeStatus(newStatus: Status) {
    try {
      await api.put(`/progress/${wordId}`, {status: newStatus});
      setStatus(newStatus);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  return <div className="flex flex-wrap gap-2">
    {statuses.map((item) => (
      <Chip key={item.value} isActive={status === item.value} onClick={() => changeStatus(item.value)}>{item.label}</Chip>
    ))}
    {errorText && <span className="w-full text-[13.5px] font-bold text-[#8A2412]">{errorText}</span>}
  </div>
}
