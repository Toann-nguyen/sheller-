import { Colors } from "web-assets";
import { IconBase } from "./icon-base";

interface IProps {
    icon: string;
    text: string;
}

export const EmptyContent = ({ icon, text }: IProps) => {
    return (
        <div className="flex flex-col justify-center items-center gap-3 w-full h-full">
            <IconBase icon={icon} color={Colors.gray[300]} className="w-[60px] h-[60px]" />
            <span className="text-lmd text-gray-500">{text}</span>
        </div>
    )
}