import classNames from "classnames";
import { useImportContactsContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
interface IProps {
    onSelect: (item) => void;
    activeId?: string;
    dataMerge?: any;
}
export const SelectFieldImport = observer(({ onSelect, activeId, dataMerge }: IProps) => {
    const { data } = useImportContactsContext()
    const [t, i18n, ready] = useTranslation('common');
    const [keyword, setKeyword] = useState("");
    const [listMerge, setLisMerger] = useState<any>([]);
    const { cacheStore } = useCoreStores();
    useEffect(() => {
        setLisMerger(dataMerge)
    }, [dataMerge])

    return (
        <div className="w-[230px] h-[250px] flex-col flex rounded bg-white shadow-lg shadow-cyan-500/50  border">
            <input
                autoFocus
                placeholder={t('search') || ""}
                onChange={(e) => {
                    setKeyword(e.target.value)
                }}
                className={`focus:outline-none focus:ring-2 
                focus:ring-transparent text-black text-md
                border-b-[1px] border-gray-100
                h-6 w-full hover:none px-3 py-4`}
            />
            <div className=" z-20 w-full flex rounded-b flex-col overflow-y-auto "
            >
                {JSON.parse(JSON.stringify(cacheStore.fieldImportContact)).map((item, index) =>
                    <button key={index} className={classNames("py-1 px-2 hover:bg-gray-100 flex items-start",
                        { "bg-blue-100": activeId === item.key },
                        { "bg-gray-50 cursor-not-allowed": listMerge.find(x => x.value === item?.value) ? true : false }
                    )}
                        disabled={listMerge.find(x => x.value === item.value) ? true : false}
                        onClick={() => { onSelect(item) }}
                    >
                        <span>{item.value}</span>
                    </button>
                )}
            </div>
        </div >
    );
})
