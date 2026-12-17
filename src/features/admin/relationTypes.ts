// Ma'no munosabati turlari va ularning o'zbekcha nomlari.
export const RELATION_TYPES = [
  {value: 'synonym', label: 'Sinonim'},
  {value: 'antonym', label: 'Antonim'},
  {value: 'hypernym', label: 'Umumiy tushuncha'},
  {value: 'hyponym', label: 'Xususiy tushuncha'},
  {value: 'meronym', label: 'Qism'},
  {value: 'holonym', label: 'Butun'},
];

export function getRelationLabel(value: string) {
  const type = RELATION_TYPES.find((item) => item.value === value);
  return type ? type.label : value;
}
