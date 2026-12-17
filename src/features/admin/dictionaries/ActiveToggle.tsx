// Lug'atni faol yoki nofaol qilish tugmasi (PATCH /dictionaries/:id { isActive }).
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Dictionary} from "../types.ts";
import Chip from "../ui/Chip.tsx";

interface Props {
  dictionary: Dictionary;
  onChanged: () => void;
  onError: (text: string) => void;
}

export default function ActiveToggle({dictionary, onChanged, onError}: Props) {
  const [isBusy, setIsBusy] = useState(false);

  async function toggle() {
    setIsBusy(true);
    try {
      await api.patch(`/dictionaries/${dictionary.id}`, {isActive: !dictionary.isActive});
      onChanged();
    } catch (error) {
      onError(getErrorText(error));
    }
    setIsBusy(false);
  }

  return <Chip small isActive={dictionary.isActive} onClick={toggle} disabled={isBusy}>
    {dictionary.isActive ? 'Nofaol qilish' : 'Faol qilish'}
  </Chip>
}
