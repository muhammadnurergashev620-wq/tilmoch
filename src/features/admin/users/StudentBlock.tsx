// "Talaba" bloki: reyting (Student.rating). Profil bo'lmasa yaratish tugmasi chiqadi.
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {UserDetailsData} from "../types.ts";
import Card from "../ui/Card.tsx";
import Message from "../ui/Message.tsx";
import OutlineButton from "../ui/OutlineButton.tsx";

export default function StudentBlock({user, onChanged}: { user: UserDetailsData, onChanged: () => void }) {
  const [isBusy, setIsBusy] = useState(false);
  const [errorText, setErrorText] = useState('');

  async function send(request: Promise<unknown>) {
    setIsBusy(true);
    try {
      await request;
      onChanged();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setIsBusy(false);
  }

  const rating = user.student ? user.student.rating : 0;
  const changeRating = (step: number) => send(api.patch(`/students/${user.id}`, {rating: Math.max(0, rating + step)}));

  return <Card title="Talaba">
    {!user.student && <OutlineButton type="button" disabled={isBusy} onClick={() => send(api.post('/students', {userId: user.id, rating: 0}))}>Talaba profilini yaratish</OutlineButton>}
    {user.student && <>
      <div className="flex items-baseline gap-3"><span className="font-serif text-[56px] leading-none">{rating}</span><span className="text-[14px] font-bold text-[#4A4A52]">reyting (Student.rating)</span></div>
      <div className="flex gap-2">
        <OutlineButton type="button" disabled={isBusy} onClick={() => changeRating(-10)}>− 10</OutlineButton>
        <OutlineButton type="button" disabled={isBusy} onClick={() => changeRating(10)}>+ 10</OutlineButton>
      </div>
    </>}
    <Message errorText={errorText}/>
  </Card>
}
