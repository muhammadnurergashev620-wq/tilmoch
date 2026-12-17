// Blok ichidagi kichik "qo'shish" shakli: maydonlar va oq tugma bir qatorda.
// onSubmit ichida `throw new Error("...")` qilinsa, o'sha matn qizil bo'lib chiqadi.
import {type FormEvent, type ReactNode, useState} from "react";
import {getErrorText} from "../../common/api.ts";
import OutlineButton from "./OutlineButton.tsx";
import Message from "./Message.tsx";

interface Props {
  buttonText: string;
  onSubmit: () => Promise<void>;
  children?: ReactNode;
}

export default function InlineForm({buttonText, onSubmit, children}: Props) {
  const [isBusy, setIsBusy] = useState(false);
  const [errorText, setErrorText] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setIsBusy(true);
    setErrorText('');
    try {
      await onSubmit();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setIsBusy(false);
  }

  return <form onSubmit={handleSubmit} className="flex flex-col gap-2">
    <div className="flex flex-wrap items-end gap-3">
      {children}
      <OutlineButton disabled={isBusy}>{buttonText}</OutlineButton>
    </div>
    <Message errorText={errorText}/>
  </form>
}
