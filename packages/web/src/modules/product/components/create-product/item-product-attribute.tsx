import classNames from "classnames";
import { ATTRIBUTE_TYPE, ItemAttribute } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, InputEditing } from "web-components";
import { DropdownMultiSelectContainer } from "../../containers/create-product/dropdown-select-attribute/dropdown-multi-select";
import { DropdownSingleSelectContainer } from "../../containers/create-product/dropdown-select-attribute/dropdown-single-select";

interface IProps {
    item: ItemAttribute;
    disabled?: boolean;
}

export const ItemProductAttribute = observer(({ item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });

    return (
        <div className={classNames("w-1/2 flex-none flex flex-row space-x-2", { " items-start": !disabled }, { " items-end": disabled })}>
            <div className={classNames("flex-none text-right", { " w-[218px]": !disabled }, { " w-[150px]": disabled })}>
                <span className="text-md text-black">{item?.name}: </span>
            </div>
            <div className={classNames("w-2/4 flex flex-col flex-none")}>
                {item.type == ATTRIBUTE_TYPE.TYPE_SELECT &&
                    <DropdownSingleSelectContainer
                        item={item}
                        disabled={disabled}
                    // flag_id={item?.id}
                    // item={item?.list_selected && item?.list_selected[0]}
                    // onSelect={(value) => item.list_selected = [value]}
                    />
                }
                {item.type == ATTRIBUTE_TYPE.TYPE_MULTI_SELECT &&
                    <DropdownMultiSelectContainer
                        disabled={disabled}
                        item={item}
                    // flag_id={item?.flag_id}
                    // item={item?.list_selected}
                    // onSelect={(value) => item.list_selected = value}
                    />
                }
                {item.type == ATTRIBUTE_TYPE.TYPE_DATE &&
                    <div className="border-b border-gray-100">
                        <DatePickerAnt
                            format='DD/MM/YYYY'
                            value={item?.value ? moment(item?.value, "YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(value) => item.value = value}
                            disableDate='before'
                            className="p-0"
                            disabled={disabled}
                        />
                    </div>
                }
                {item.type == ATTRIBUTE_TYPE.TYPE_TEXT &&
                    <InputEditing
                        value={item?.value}
                        onChange={(value) => item.value = value}
                        disabled={disabled}
                    />
                }
                {item?.error_value && <span className=' font-normal text-lsm text-red-300'>{t(item?.error_value)}</span>}
            </div>
        </div>
    )
})