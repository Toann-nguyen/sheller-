import { ReactNode } from "react";
import { useTranslation } from "react-i18next";

interface IProps {
    title: string;
    showSelectAll?: boolean;
    onChangeAll?: () => void;
    data?: any[];
    renderItem: (item) => ReactNode
}
export const BaseSelect = ({ showSelectAll, onChangeAll, title, data, renderItem }) => {
    const [t] = useTranslation("common");
    return <div className="flex flex-col space-y-[10px] w-full">
        <div className="flex flex-row justify-between">
            <span className="text-lmd font-medium">{title}</span>
            {showSelectAll &&
                <button onClick={() => onChangeAll()}>
                    <span className="text-xs text-blue-400">{t("all")}</span>
                </button>
            }
        </div>
        <div className="flex flex-row flex-wrap gap-2 ">
            {data.map((item, index) => renderItem(item, index)
            )}
        </div>
    </div>
}