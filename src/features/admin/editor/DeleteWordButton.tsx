// So'zni o'chirish tugmasi: tasdiqdan keyin DELETE /words/:id, so'ng so'zlar ro'yxatiga qaytadi.
import {useState} from "react";
import {useNavigate} from "react-router";
import {deleteRequest} from "../deleteRequest.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";

export default function DeleteWordButton({wordId}: { wordId: number }) {
  const [errorText, setErrorText] = useState('');
  const navigate = useNavigate();

  return <span className="flex flex-wrap items-center gap-2">
    <DeleteButton label="So'zni o'chirish" question="Ma'nolari ham o'chadi. Davom etamizmi?"
                  onConfirm={() => deleteRequest(`/words/${wordId}`, setErrorText, () => navigate('/admin/words'))}/>
    <Message errorText={errorText}/>
  </span>
}
