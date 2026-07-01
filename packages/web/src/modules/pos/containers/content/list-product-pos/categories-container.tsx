import { ItemMenuCategory } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ListCategory } from "./list-category";

interface IProps {
    item?: any
    listCategory?: ItemMenuCategory[]
    listSelected: (value: ItemMenuCategory[]) => void
    setLisCategory?: React.Dispatch<React.SetStateAction<ItemMenuCategory[]>>
}


export const CategoriesContainer = observer(({ item, listSelected, listCategory, setLisCategory }: IProps) => {
    const [t, i18n, ready] = useTranslation('category', { keyPrefix: 'create_category' });

    return (
        <div className="bg-white w-[600px] drop-shadow-md flex flex-col border border-t border-gray-100">
            <ListCategory
                classNameHeight='h-[160px]'
                onChangeItem={(id) => {
                }}
                onCallbackParentId={undefined}
                numberCol={3}
                setLisCategory={setLisCategory}
                parent_id={undefined}
                listSelected={value => listSelected(value)}
                dataMenuUpdate={listCategory}
                className=''
            />
        </div>
    )
})

