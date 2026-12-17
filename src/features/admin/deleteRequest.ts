// DELETE so'rovini yuboradi: muvaffaqiyatli bo'lsa onDone chaqiriladi, xato bo'lsa matni setErrorText ga beriladi.
import {api, getErrorText} from "../common/api.ts";

export async function deleteRequest(url: string, setErrorText: (text: string) => void, onDone: () => void) {
  try {
    await api.delete(url);
    setErrorText('');
    onDone();
  } catch (error) {
    setErrorText(getErrorText(error));
  }
}
