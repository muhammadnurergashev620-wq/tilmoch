// Qum rangli blok ichidagi shakl: yuborishda tugmani bloklaydi, xato yoki natijani ko'rsatadi.
// onSubmit ichida `throw new Error("...")` qilinsa, o'sha matn qizil bo'lib chiqadi.
import {type FormEvent, type ReactNode, useState} from "react";
import {getErrorText} from "../../common/api.ts";
import Card from "./Card.tsx";
import DarkButton from "./DarkButton.tsx";
import Message from "./Message.tsx";

interface Props {
  title: string;
  buttonText: string;
  okText: string;
  onSubmit: () => Promise<void>;
  children: ReactNode;
}

export default function FormCard({title, buttonText, okText, onSubmit, children}: Props) {
  const [isBusy, setIsBusy] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [doneText, setDoneText] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setIsBusy(true);
    setErrorText('');
    setDoneText('');
    try {
      await onSubmit();
      setDoneText(okText);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setIsBusy(false);
  }

  return <form onSubmit={handleSubmit}>
    <Card title={title}>
      {children}
      <div className="flex flex-wrap items-center gap-3">
        <DarkButton disabled={isBusy}>{buttonText}</DarkButton>
        <Message errorText={errorText} okText={doneText}/>
      </div>
    </Card>
  </form>
}
