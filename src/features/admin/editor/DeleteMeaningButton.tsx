// Ma'noni o'chirish tugmasi (tarjima, misol va birikmalari ham o'chadi).
import {useState} from "react";
import {deleteRequest} from "../deleteRequest.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";

export default function DeleteMeaningButton({meaningId, onDeleted}: { meaningId: number, onDeleted: () => void }) {
  const [errorText, setErrorText] = useState('');

  return <span className="flex flex-wrap items-center gap-2">
    <DeleteButton label="Ma'noni o'chirish" question="Tarjima va misollari ham o'chadi. Davom etamizmi?"
                  onConfirm={() => deleteRequest(`/meanings/${meaningId}`, setErrorText, onDeleted)}/>
    <Message errorText={errorText}/>
  </span>
}
