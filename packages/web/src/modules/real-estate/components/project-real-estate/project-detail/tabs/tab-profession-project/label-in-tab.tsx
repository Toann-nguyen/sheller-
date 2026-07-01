import { IconBase } from "web-components";

interface IProps {
  icon: string;
  label: string;
}

export const LabelInTabProfession = ({ icon, label }: IProps) => {
  return <div className="h-10 flex items-center gap-2 px-3 border-b text-llg font-medium text-blue-600">
    <IconBase icon={icon} size={20} color={"currentColor"} />
    <span>{label}</span>
  </div>
}
