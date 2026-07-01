import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from "web-components";
import { ListCategory } from "./list-category";

interface IProps {
    onCloseModal: (value: boolean) => void;
    categories?: any[]
    onSelected?: (categories?: any[]) => void;
}

export const ModalChooseCategories = observer(({ onSelected, onCloseModal, categories }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_categories' });
    const [idSelected, setIdSelected] = useState<number>()
    const [keyword, setKeyword] = useState("");
    const [listCategory, setlistCategory] = useState<any[]>([])

    useEffect(() => {
        if (categories)
            setlistCategory(categories)
    }, [categories])

    const onCheckCategory = () => {
        if (!listCategory || listCategory?.length === 0) {
            Toast('error_select_category', 'error')
            return;
        }
        onSelected && onSelected(listCategory);
        onCloseModal(false);
    }

    const onClose = () => {
        if (categories)
            setlistCategory(categories)
        onCloseModal(false);
    }

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[44px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    {/* <ButtonBase
                        iconLeft='add-outline'
                        label={t('create_new') || ''}
                        size='xs'
                        onClick={() => { }}
                        template="ActionBlueOutline"
                    /> */}
                </div>
            </div>
            <div className='flex-none h-[333px] w-full'>
                <div className="w-full flex items-center px-3 py-2">
                    <div className="w-1/2">
                        <input className="w-full px-2 py-[7px] border text-gray-900 placeholder:text-gray-900 text-lxs border-gray-100 rounded"
                            placeholder={t('search_placeholder') || ''}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                        />
                    </div>
                </div>
                <ListCategory classNameHeight=' h-[160px]'
                    // onChangeItem={(id) => {
                    //     // data.category = [id]
                    // }}
                    onCallbackParentId={idSelected => setIdSelected(idSelected)}
                    numberCol={3.5}
                    parent_id={idSelected ? idSelected : 0}
                    listSelected={(value) => setlistCategory && setlistCategory(value)}
                    keySearch={keyword}
                    className='pl-6 pr-4'
                />
            </div>
            <div className='flex-none h-[52px] w-full flex items-center border-t-[1px] border-gray-100'>
                <div className="w-1/2 flex flex-row space-x-1 px-3">
                    <span className="">{t('selected')}: </span>
                    {listCategory?.length === 0 &&
                        <span className="text-gray-900 font-medium">{t('not_select')}</span>
                    }
                    {(listCategory && listCategory?.length > 0) && listCategory?.map((it, i) =>
                        <span className="text-gray-900 font-medium">{it?.name} {i < listCategory?.length - 1 ? ' > ' : ''}</span>
                    )}
                </div>
                <div className='w-1/2 flex flex-row justify-end items-center h-full  space-x-2 px-3'>
                    <ButtonBase label={t('button_cancel') || ''} size='xs' onClick={onClose} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_confirm') || ''}
                        onClick={onCheckCategory}
                    />
                </div>
            </div>
        </div>
    );
})