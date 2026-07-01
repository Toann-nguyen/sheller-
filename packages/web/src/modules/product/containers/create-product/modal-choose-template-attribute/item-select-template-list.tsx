import classNames from "classnames";
import { ListAttributeSetProvider, useCreateProductContext } from "core-modules";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

interface IProps {
    onSelected: (template) => void;
    template: any;
}

export const ItemSelectTemplateList = observer(({ template, onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_template_attribute' });
    const { data } = useCreateProductContext();
    const [keyword, setKeyword] = useState("");

    let provider = useMemo(() => {
        let p = new ListAttributeSetProvider();
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()
    }, [keyword])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    return (
        <div className="w-full px-3 py-2">
            <div className="w-full">
                <input className="w-full px-2 py-[7px] border text-gray-900 
                            placeholder:text-gray-900 text-lxs border-gray-100 rounded focus:outline-none"
                    placeholder={t('search') || ''}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                    }}
                />
            </div>
            <div className="overflow-y-auto py-3">
                {provider.data.map((itTemp, i) =>
                    <button key={i} className={classNames("w-full px-3 py-1 mb-1 flex items-start", { " bg-blue-50": template?.id == itTemp?.id })}
                        onClick={() => {
                            onSelected(itTemp)
                        }}
                    >
                        <span className="text-md text-black">{itTemp.name}</span>
                    </button>
                )}
            </div>
        </div>
    );
})