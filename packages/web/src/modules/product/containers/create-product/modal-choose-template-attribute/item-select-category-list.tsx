import { ListAttributeSetProvider, useCreateProductContext } from "core-modules";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListCategory } from "../modal-choose-categories/list-category";

export const ItemSelectCategoryList = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_template_attribute' });
    const { data } = useCreateProductContext();
    const [keyword, setKeyword] = useState("");
    const [idSelected, setIdSelected] = useState<number>()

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
            <ListCategory classNameHeight=' h-[160px]'
                    onChangeItem={(id) => {}}
                    onCallbackParentId={idSelected => setIdSelected(idSelected)}
                    numberCol={1.5}
                    parent_id={idSelected ? idSelected : 0}
                    //listSelected={(value) => setlistCategory && setlistCategory(value)}
                    className='pl-6 pr-4'
                />
        </div>
    );
})