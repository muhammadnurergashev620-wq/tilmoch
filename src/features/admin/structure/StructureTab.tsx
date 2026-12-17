// Tanlangan bo'limga qarab kerakli komponentni ko'rsatadi.
import PartsOfSpeechSection from "./PartsOfSpeechSection.tsx";
import PropertiesSection from "./PropertiesSection.tsx";
import DomainsSection from "./DomainsSection.tsx";
import PronunciationSection from "./PronunciationSection.tsx";
import RelationRulesSection from "./RelationRulesSection.tsx";

export default function StructureTab({tab, languageId}: { tab: number, languageId: number }) {
  if (tab === 0) return <PartsOfSpeechSection languageId={languageId}/>;
  if (tab === 1) return <PropertiesSection languageId={languageId}/>;
  if (tab === 2) return <DomainsSection languageId={languageId}/>;
  if (tab === 3) return <PronunciationSection languageId={languageId}/>;
  return <RelationRulesSection languageId={languageId}/>;
}
