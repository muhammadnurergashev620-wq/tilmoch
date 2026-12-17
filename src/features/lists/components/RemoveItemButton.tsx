// So'zni ro'yxatdan olib tashlash tugmasi (×): DELETE /word-lists/:id/items/:wordId.
import {api} from "../../common/api.ts";

export default function RemoveItemButton({listId, wordId, onRemoved}: { listId: number, wordId: number, onRemoved: () => void }) {
  async function remove() {
    await api.delete(`/word-lists/${listId}/items/${wordId}`);
    onRemoved();
  }

  return <button type="button" onClick={remove} aria-label="Ro'yxatdan olib tashlash" title="Ro'yxatdan olib tashlash"
                 className="bp-out flex size-[42px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[rgba(21,21,26,.35)] bg-transparent text-[18px] font-bold text-[#15151A]">
    &times;
  </button>
}
