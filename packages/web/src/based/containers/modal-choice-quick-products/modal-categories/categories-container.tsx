import { ItemMenuCategory } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { ListCategory } from "./list-category";

interface IProps {
    item?: any
    onCloseDropdown?: () => void
    listSelected: (value: ItemMenuCategory[]) => void
}


export const CategoriesContainer = observer(({ item, onCloseDropdown, listSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('category', { keyPrefix: 'create_category' });
    const [category, setCategory] = useState<ItemMenuCategory[]>([])

    const handleSelectCategoreis = () => {
        try {
            if (category.length > 0) {
                listSelected && listSelected(category)
            }
            onCloseDropdown && onCloseDropdown()
        } catch (error) {
            console.log('error', error)
        }
    }


    return (
        <div className="bg-white border-t-[1px] w-[600px] drop-shadow-md flex flex-col">
            <div className="px-3 py-2">
                <input
                    className='w-[397px] border pl-2 flex outline-none px-2 h-7 rounded
                               border-gray-100 text-lxs placeholder:text-gray-400'
                    placeholder={t("find_category") || ""}
                />
            </div>
            <div className="w-full border border-gray-100 px-3 py-2">
                <ListCategory
                    classNameHeight='h-[160px]'
                    onChangeItem={(id) => {
                    }}
                    onCallbackParentId={undefined}
                    numberCol={3}
                    parent_id={undefined}
                    listSelected={value => setCategory(value)}
                    dataMenuUpdate={undefined}
                    className='pr-1'
                />
            </div>

            <div className='flex-row h-[52px] w-full flex space-x-2 px-3 items-center justify-end border-y-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs'
                    onClick={() => {
                        onCloseDropdown && onCloseDropdown()
                    }}
                />
                <ButtonBase
                    iconLeft="complete"
                    template='ActionBlue'
                    size='xs'
                    onClick={() => handleSelectCategoreis()}
                    label={t('confirm') || ''}
                />
            </div>
        </div>
    )
})

