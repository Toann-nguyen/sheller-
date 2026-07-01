import { SetupShippingFeeContext, SetupShippingFeeContextType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, CollapseExtend, DatePickerCustom, IconBase } from "web-components";
import { CreateShippingFeeByRegion } from "./create-shipping-fee-by-region";
interface IProps {
    context: any
}

export const HearderShippingFee = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "setup_shipping_fee" });
    const { setCreate, isCreate, itemUpdate, filter, onRefresh } = useContext(props.context) as SetupShippingFeeContextType;
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreate, itemUpdate])
    return (
        <div className="w-full">
            {
                !isCreate &&
                <div className="flex justify-between items-center border-b border-gray-100 px-3 py-3 w-full">
                    <span className="font-medium text-llg">{t("header")}</span>
                    <div className='flex flex-row space-x-4'>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='sort-outline' size={'16px'} />
                            <span className='text-md font-normal'>{t('date_create')}</span>
                            <IconBase icon='arrowdown' size={'16px'} />
                        </div>
                        <DatePickerCustom
                            onChange={(start, end) => {
                                filter.types[0].start = start.format('DD-MM-YYYY');
                                filter.types[0].end = end.format('DD-MM-YYYY');
                                onRefresh();
                            }}
                            startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                            endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                        />
                        <ButtonBase iconLeft="add-outline" template="ActionBlueOutline" size="xs" label={t("create_new")!} onClick={() => { setCreate(true) }} />
                    </div>
                </div>
            }
            <CollapseExtend isOpen={!!isCreate}>
                <div ref={divRef}>
                    <CreateShippingFeeByRegion context={SetupShippingFeeContext} />
                </div>
            </CollapseExtend>
        </div>
    )
})