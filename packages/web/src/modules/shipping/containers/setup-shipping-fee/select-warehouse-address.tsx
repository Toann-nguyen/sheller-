import { Dropdown } from "antd";
import { ADDRESS_TYPE, IPOS, IWarehouseAddress } from "core-model";
import { useCreateSetupShippingFeeContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { TabBarSelect } from "./dropdown-select-address-by-tab";
interface IProps {
    onSelect?: (item: any) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    id?: number;
    value?: any
    disabled?: boolean;
}
export const SelectWarehouseAddress = observer(({
    onSelect,
    isFirstSearch,
    onBlur,
    placeholder,
    excludeIds,
    label,
    id,
    value,
    disabled,
}: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "setup_shipping_fee" })
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addAddress } = useCreateSetupShippingFeeContext()
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (el: IWarehouseAddress & IPOS ,type: ADDRESS_TYPE) => {
        let mappingData: any

        if(type == ADDRESS_TYPE.WAREHOUSE){ 
            mappingData = {
                "type": ADDRESS_TYPE.WAREHOUSE,
                "id": el.id,
                "name": el.name,
                "province_name": el.province?.name,
                "province_gso_id": el.province?.id,
                "district_name": el.district?.name,
                "district_gso_id": el.district?.id,
                "ward_name": el.ward?.name,
                "ward_gso_id": el.ward?.id,
                "address": el.address
            }
        }

        if(type == ADDRESS_TYPE.POS){ 
            mappingData = {
                "type":  ADDRESS_TYPE.POS,
                "id": el.id,
                "name": el.name,
                "province_name": el.province,
                "province_gso_id": el.province_gso_id,
                "district_name": el.district,
                "district_gso_id": el.district_gso_id,
                "ward_name": el.ward,
                "ward_gso_id": el.ward_gso_id,
                "address": el.address
            }
        }
        if(!mappingData) return 
        addAddress(mappingData)
        setActiveDropdonw(false);
        setActiveSearch(false)

    }

    const onBlurChange = () => {
        setTimeout(() => {
            // setActiveSearch(false)
            // setActiveDropdonw(false)
            setKeyword("")
            onBlur && onBlur()
        }, 300)
    }

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'F2') {
                onCloseModalQuick(true);
            }
            if (event.key === 'F1') {
                inputRef.current.focus();
                setActiveDropdonw(true);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.eventEmiter.on("add_product", () => {
            inputRef.current.focus();
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product", () => {
                inputRef.current.focus();
                setActiveDropdonw(true);
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full  items-center">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><TabBarSelect
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                setActiveDropdonw(value)
                if (!value) {
                    setActiveSearch(false)
                }
            }}
        >
            {(!isActiveSearch) ? (
                <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                    <IconBase icon="add-outline" size={'16px'} color={Colors.blue[400]} />
                    <span className="text-blue-400 text-md underline">{t("add")}</span>
                </button>

            )
                :
                <div
                    className="space-x-2"
                    onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                    <input
                        autoFocus
                        placeholder={placeholder || t('enter_address') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent w-[300px] text-black text-md
                    border-b-[1px] border-blue-600 hover:none`}
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                    />
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                        }}
                    >
                        <span>{t("select_manny")}</span>
                    </button>
                </div>

            }
        </Dropdown>
    </div>
})

