import { CreateComboProductProvider } from "core-modules";
import { ProductModel } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectProductComboQuick } from "../select-product-combo-quick";
import { CreateComboProduct } from "./create-combo-product";

interface IProps {
    onCloseModal: () => void;
    onSelect?: (item: ProductModel[]) => void;
    warehouse_id?: number;
    type: "group" | "bundle";
}
// "ghim create"
export const ModalChoiceQuickComboProducts = observer(({ warehouse_id, onCloseModal, onSelect, type }: IProps) => {
    const [t, i18n, ready] = useTranslation('common');
    const [selected, setSelected] = useState<ProductModel[]>()
    const [isCreateCombo, setCreateCombo] = useState<boolean>(false)


    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{isCreateCombo ? t('create_combo') : t('quick_choice_product')}</span>
                    <button onClick={() => { onCloseModal() }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none w-full'>
                {isCreateCombo ?
                    <CreateComboProductProvider type={type}>
                        <CreateComboProduct onClose={() => setCreateCombo(false)} />
                    </CreateComboProductProvider>
                    :
                    <div className="h-[377px]">
                        <SelectProductComboQuick setCreateCombo={setCreateCombo}
                            warehouse_id={warehouse_id}
                            onClose={onCloseModal}
                            onSelection={onSelect}
                            type={type}
                        />
                    </div>
                }
            </div>

        </div>
    );
})