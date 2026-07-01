import { observer } from "mobx-react";
import { IconBase } from "web-components";

interface IProps {
    value: string | number,
    onChange: (value?: string) => void;
    placeholder?: string

}
export const BaseInputSearch = observer(({ value, onChange, placeholder }: IProps) => {
    const onChangeText = (value) => {
        onChange(value);
        value.stopPropagation()

    }
    return <div className=" border border-gray-200 space-x-2 pl-3 py-[9px] max-w-[400px] w-full rounded bg-white h-[36px] flex flex-row items-center">
        <IconBase icon="search-outline" size={16} />
        <input
            onChange={(e) => onChangeText(e.target.value)}
            value={value}
            className=" w-full h-full focus:outline-none"
            placeholder={placeholder || "Tìm kiếm"} />
    </div>

})