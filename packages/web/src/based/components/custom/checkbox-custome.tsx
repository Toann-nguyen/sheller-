import classNames from "classnames";
import { ButtonIcon } from "../common";

interface IProps {
    item: any;
    checked: Number[];
    setChecked: (value: Number[]) => void;
    isDisabled?: boolean;
}
export const CheckboxCustome = ({ item, checked, setChecked, isDisabled }: IProps) => {
    console.log(isDisabled)
    const handleChecked = (value: Number) => {
        if (setChecked) {
            if (checked.includes(value)) {
                setChecked(checked.filter((item) => item !== value));
            } else {
                setChecked([...checked, value]);
            }
        }
    }
    return (
        <div
            onClick={() => !isDisabled && handleChecked(item?.id)}
            className="flex items-center gap-0.5 cursor-pointer">
            <ButtonIcon
                icon={checked?.includes(item?.id) ? "checkbox-outline" : "square"}
                size={"xxs"}
                color="currentColor"
                className={classNames("h-7 w-7 flex-none", {
                    "text-blue-600": checked?.includes(item?.id),
                    "hover:text-blue-400": !isDisabled
                },
                )}
            />
            <span>{item?.label}</span>
        </div>
    )
}