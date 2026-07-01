import { Dropdown } from "antd";
import { CutSignOfVietNamese } from "core-common";
import { PaymentMethodModel } from "core-model";
import { useCreateListAccountContext } from "core-modules";
import { PaymentsAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";

interface IProps {
    onSelect?: (items: PaymentMethodModel[]) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: PaymentMethodModel[];
    disabled?: boolean;
    includes?: number[];
}

export const SelectPaymentsMethodContainer = observer(({ placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled, includes }: IProps) => {
    const [t, i18n, ready] = useTranslation('common');
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const inputRef = useRef<any>();
    const [paymentMethod1, setPaymentsMethod1] = useState<PaymentMethodModel[]>([]);
    const [paymentMethod2, setPaymentsMethod2] = useState<PaymentMethodModel[]>([]);
    const [keyword, setKeyword] = useState<string>('');
    const { data } = useCreateListAccountContext();
    const [selected, setSelected] = useState<PaymentMethodModel[]>([]);
    useEffect(() => {
        PaymentsAPI.listPaymentMethod({ id: includes?.join(','), page_size: 100, is_active: 1 }).then((res) => {
            if (res.Status) {
                console.log("data.payment_methods", res.Data.data)
                const paymentMethods1 = res.Data.data.slice(0, 3).map((method) => ({
                    ...method,
                }));
                const paymentMethods2 = res.Data.data.slice(3).map((method) => ({
                    ...method,
                    isSelected: selected ? selected.some((selected) => selected.id === method.id) : false,
                }));
                setPaymentsMethod1([...paymentMethods1]);
                setPaymentsMethod2([...paymentMethods2]);
            }
        });
    }, [selected]);

    useEffect(() => {
        if (isFirstSearch) {
            setActiveDropdown(isFirstSearch);
        }
    }, [isFirstSearch]);
    const toggleItemSelection = (selectedItem) => {
        const updatedItems = [...paymentMethod2];
        const selectedItemIndex = updatedItems.findIndex((item) => item.id === selectedItem.id);
        handleChange({ id: selectedItem.id, name: selectedItem.name })
        if (selectedItemIndex !== -1) {
            updatedItems[selectedItemIndex].isSelected = !updatedItems[selectedItemIndex].isSelected;
            setPaymentsMethod2(updatedItems);

            console.log(updatedItems[selectedItemIndex].isSelected)
            const selectedItems = updatedItems.filter((item) => item.isSelected);
            setSelected(selectedItems);
        }
    };


    const renderDropdown = () => {
        const filteredPaymentMethods = paymentMethod2.filter((item) => !item.isSelected);
        return (
            <div id={"scrollableDiv1"} className="z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border shadow-lg shadow-cyan-500/50">
                <div className="py-3 mx-3 text-md border-b border-gray-100">
                    <input
                        className="w-full focus:outline-none "
                        placeholder={t('search')!}
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)} />
                </div>
                {filteredPaymentMethods?.filter(x => CutSignOfVietNamese(x.name)?.toLocaleLowerCase().includes(CutSignOfVietNamese(keyword).toLocaleLowerCase().trim())).map((item, index) => (
                    <button
                        key={index}
                        onClick={() => toggleItemSelection(item)}
                        className={`text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-50 space-x-1.5`}
                    >
                        <span className="line-clamp-1">{item.name}</span>
                    </button>
                ))}
            </div>
        );
    };

    const handleChange = ({ id, name }) => {
        const isCheck = isInArray(data.payment_methods, id, name)
        if (isCheck) {
            data.payment_methods = data.payment_methods?.filter((item) => item.id !== id)
        } else {
            data.payment_methods = [...data.payment_methods || [], { id, name }]
        }

    }

    function isInArray(objects, idToCheck, nameToCheck) {
        if (!objects) return;
        for (let obj of objects) {
            if (obj.id === idToCheck && obj.name === nameToCheck) {
                return true;
            }
        }
        return false;
    }

    return (
        <div className="relative flex w-full gap-4 overscroll-auto">
            {paymentMethod1?.map((item, index) => (
                <CheckBox
                    primary
                    size="xs"
                    label={t(`${item.name}`)!}
                    checked={data.payment_methods?.some((selected) => selected.id === item.id)}
                    onChange={() => handleChange({ id: item.id, name: item.name })}
                />
            ))
            }

            {selected && selected.length > 0 && (
                <>
                    {selected.map((item) => (
                        <div key={item.name} className="flex-none flex flex-row gap-4 ">
                            <CheckBox
                                primary
                                size="xs"
                                label={t(`${item.name}`)!}
                                checked={isInArray(data.payment_methods, item.id, item.name)}
                                onChange={() => handleChange({ id: item.id, name: item.name })}
                            />
                        </div>
                    ))}
                </>

            )}

            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement="bottomRight"
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdown}
                onOpenChange={(value) => {
                    setActiveDropdown(value);
                    if (value) setActiveDropdown(true);
                }}
            >
                <div className="w-full flex">

                    {!disabled && (
                        <button
                            onClick={() => {
                                setActiveDropdown(true);
                                setTimeout(() => {
                                    inputRef.current?.focus();
                                }, 200);
                            }}
                            className=""
                        >
                            <IconBase icon="add-outline" color={Colors.blue[400]} size="12px" />
                        </button>
                    )}
                </div>
            </Dropdown>
        </div>
    );
});






