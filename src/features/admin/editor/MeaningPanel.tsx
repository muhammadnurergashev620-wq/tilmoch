// Tanlangan ma'noning barcha bloklari: ma'no, tarjimalar, misollar, birikmalar, xususiyatlar, munosabatlar.
import type {Meaning} from "../wordTypes.ts";
import MeaningForm from "./MeaningForm.tsx";
import TranslationsBlock from "./TranslationsBlock.tsx";
import ExamplesBlock from "./ExamplesBlock.tsx";
import CollocationsBlock from "./CollocationsBlock.tsx";
import PropertiesBlock from "./PropertiesBlock.tsx";
import RelationsBlock from "./RelationsBlock.tsx";

export default function MeaningPanel({meaning, languageId, onChanged}: { meaning: Meaning, languageId: number, onChanged: () => void }) {
  return <>
    <MeaningForm meaning={meaning} onChanged={onChanged}/>
    <TranslationsBlock meaning={meaning} onChanged={onChanged}/>
    <ExamplesBlock meaning={meaning} onChanged={onChanged}/>
    <CollocationsBlock meaning={meaning} onChanged={onChanged}/>
    <PropertiesBlock meaning={meaning} languageId={languageId} onChanged={onChanged}/>
    <RelationsBlock meaning={meaning} onChanged={onChanged}/>
  </>
}
