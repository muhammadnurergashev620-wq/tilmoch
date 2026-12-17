// "O'qituvchi" bloki: rezyume, tajriba (yil), bosh o'qituvchimi. Profil bo'lmasa POST, bo'lsa PATCH /teachers/:id.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {UserDetailsData} from "../types.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import YesNoChips from "../ui/YesNoChips.tsx";

export default function TeacherBlock({user, onChanged}: { user: UserDetailsData, onChanged: () => void }) {
  const teacher = user.teacher;
  const [resume, setResume] = useState(teacher?.resume || '');
  const [years, setYears] = useState(teacher ? String(teacher.yearsOfExperience) : '0');
  const [isHeadTeacher, setIsHeadTeacher] = useState(teacher ? teacher.isHeadTeacher : false);

  async function save() {
    const yearsOfExperience = Number(years);
    if (!Number.isInteger(yearsOfExperience) || yearsOfExperience < 0) throw new Error("Tajriba butun son bo'lishi kerak.");
    const body = {resume: resume.trim() || undefined, yearsOfExperience, isHeadTeacher};
    await (teacher ? api.patch(`/teachers/${user.id}`, body) : api.post('/teachers', {...body, userId: user.id}));
    onChanged();
  }

  return <FormCard title="O'qituvchi" buttonText={teacher ? 'Saqlash' : 'Profil yaratish'} okText="Saqlandi." onSubmit={save}>
    <Field id="teacher-resume" label="Rezyume" value={resume} onChange={setResume}/>
    <Field id="teacher-years" type="number" label="Tajriba (yil)" value={years} onChange={setYears}/>
    <YesNoChips label="Bosh o'qituvchi" yesText="Ha" noText="Yo'q" value={isHeadTeacher} onChange={setIsHeadTeacher}/>
  </FormCard>
}
