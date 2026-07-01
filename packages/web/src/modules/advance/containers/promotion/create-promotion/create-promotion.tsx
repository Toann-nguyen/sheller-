import { Dropdown } from "antd";
import { PROMOTION_TYPE } from "core-model";
import { useCreatePromotionsContext, useManagementPromotionContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, CheckBox, DatePickerAnt, IconBase, InputEditing, RadioGroup } from "web-components";
import { MethodDiscountPromotionContainer } from "./method-discount-promotion/method-discount-promotion";
import { MethodDonatePromotionContainer } from "./method-donate-product-promotion/method-donate";
import { SelectGroupCustomerApply } from "./select-group-customer-apply";
import { SelectOrderApply } from "./select-order-apply";

export const CreatePromotionContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('promotion');
    const { data } = useCreatePromotionsContext();
    const { setCreateOrUpdate } = useManagementPromotionContext()
    const [showAdvance, setShowAdvance] = useState(false);
    const [openDropdownWeek, setOpenDropdownWeek] = useState(false)
    const [openDropdownMonth, setOpenDropdownMonth] = useState(false)
    const dataWeek = [
        {
            key: 1,
            label: t("monday")
        },
        {
            key: 2,
            label: t("tusday")
        },
        {
            key: 3,
            label: t("wednesday")
        },
        {
            key: 4,
            label: t("thusday")
        },

    ]
    const renderDropdownWeek = () => {
        return <div className="w-[200px] bg-white shadow-lg  flex flex-col">
            {dataWeek.map((item =>
                <button className="p-2 text-start hover:bg-gray-50">{item.label} </button>))}
        </div>
    }

    return <div className="w-full flex flex-col">
        <span className="font-medium text-llg border-b p-3 ">{t("add_new")} {t("header")}</span>
        <div className="p-3 w-full flex items-center space-x-3 border-b">
            <span>{t("choose_type_promotion")}: </span>
            <RadioGroup primary data={[{ label: t("%"), value: PROMOTION_TYPE.DISCOUNT }, { label: t("donate_product"), value: PROMOTION_TYPE.DONATE_PRODUCT },]}
                onChange={(e) => { data.type = e }}
                value={data.type} />
        </div>
        <div className="w-full flex flex-col">
            <div className="w-full flex flex-col p-3 ">
                <div className="w-full space-y-2 flex flex-col border-b pb-4 ">
                    <span className="font-medium text-llg text-blue-600">{t("infomation")}</span>
                    <div className="w-full flex space-x-6">
                        <div className="w-1/2 flex flex-col space-y-4">
                            <div className="w-full flex space-x-2">
                                <span className="w-28 text-end">{t("name")}: </span>
                                <InputEditing
                                    placeholder={t("enter_name")!}
                                    className='placeholder:text-md placeholder:text-gray-500'
                                    onChange={(value) => data.name = (value)}
                                    value={data.name}
                                />
                            </div>
                            <div className="w-full flex space-x-2 items-center">
                                <span className="w-[114px] text-end">{t("code_promotion")}: </span>
                                <InputEditing
                                    placeholder={t("enter_code")!}
                                    className='placeholder:text-md placeholder:text-gray-500'
                                    onChange={(value) => data.code = (value)}
                                    value={data.code}
                                />
                            </div>
                            <div className="w-1/2 flex space-x-2">
                                <div className="flex w-full items-center space-x-2">
                                    <span className="w-[100px] text-end">{t("qty_apply")}:</span>
                                    <div className="w-[300px]">
                                        <InputEditing
                                            placeholder={t("enter_qty")!}
                                            className='placeholder:text-md placeholder:text-gray-500'
                                            onChange={(value) => data.quantity = Number(value)}
                                            value={String(data.quantity)}
                                        />
                                    </div>

                                </div>
                                <CheckBox label={t("unlimited")!} size="xs" primary checked />
                            </div>
                        </div>
                        <div className="w-1/2 flex flex-col space-y-4">
                            <span>{t("description")}:</span>
                            <textarea
                                className='resize-none w-full border h-[144px] focus:outline-none border-gray-100 px-3 py-2.5'
                                placeholder={t('enter_description')!}
                                onChange={(describe) => (data.description = describe.target.value)}
                                value={data.description}
                            />
                        </div>
                    </div>
                </div>

            </div>
            <div className="w-full border-l p-3 flex flex-col space-y-2">
                <span className="font-medium text-llg text-blue-600">{t("time_apply")}</span>
                <div className="w-full flex space-x-3 pl-5">
                    <div className="flex w-1/3  items-center">
                        <span className="w-32">{t("date_start")}:</span>
                        <DatePickerAnt
                            format='DD/MM/YYYY'
                            // value={value ? moment(value, "YYYY-MM-DD HH:mm:ss") : undefined}
                            // onChange={(value) => onChange(value?.toISOString())}
                            disableDate='before'
                            className="p-0 "
                        />

                    </div>
                    <div className="w-full flex ">
                        <div className="flex w-1/3 items-center">
                            <span className="w-32">{t("date_end")}:</span>
                            <DatePickerAnt
                                format='DD/MM/YYYY'
                                // value={value ? moment(value, "YYYY-MM-DD HH:mm:ss") : undefined}
                                // onChange={(value) => onChange(value?.toISOString())}
                                disableDate='before'
                                className="p-0"
                            />
                        </div>
                        <CheckBox label={t("unlimited")!} size="xs" checked primary />
                    </div>
                </div>

                <CheckBox label={t("show_advance")!} size="xs" onChange={() => setShowAdvance(!showAdvance)} checked={showAdvance} primary />
                {showAdvance && <div className="w-full p-3 bg-gray-50 space-y-2">
                    <div className="w-full flex space-x-2">
                        <span>{t("apply_form")}</span>
                        <div className="w-20"><InputEditing placeholder=" " /> </div>
                        <span>{t("to")}</span>
                        <div className="w-20"><InputEditing /> </div>
                    </div>
                    <div className="w-full flex space-x-2 items-center">
                        <span>{t("apply_in_week")}:</span>
                        <Dropdown
                            dropdownRender={() => renderDropdownWeek()}
                            open={openDropdownWeek}
                            placement='bottomCenter'
                            trigger={['click']}
                            onOpenChange={(value) => setOpenDropdownWeek(value)}
                        >
                            {!openDropdownWeek ? <div className='flex flex-col items-start'>
                                <button
                                    className='flex pl-2 pr-[11px] py-1  rounded-full bg-blue-50'
                                    onClick={() => {
                                        // setAll(false);
                                    }}
                                >
                                    <span className='text-lmd text-blue-600'>{t('all')}</span>
                                    <div className=' flex items-center justify-center pl-1 '>
                                        <IconBase icon='close-outline' size={'16px'} color={Colors.blue[600]} />
                                    </div>
                                </button>
                            </div> : <input className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent text-black text-md h-6  hover:none`} placeholder="Chọn" />}
                        </Dropdown>

                    </div>
                    <div className="w-full flex space-x-2 items-center">
                        <span>{t("apply_in_month")}:</span>
                        <Dropdown
                            dropdownRender={() => renderDropdownWeek()}
                            open={openDropdownMonth}
                            placement='bottomCenter'
                            trigger={['click']}
                            onOpenChange={(value) => setOpenDropdownMonth(value)}
                        >
                            {!openDropdownMonth ?
                                <div className='flex flex-col items-start'>
                                    <button
                                        className='flex pl-2 pr-[11px] py-1  rounded-full bg-blue-50'
                                        onClick={() => {
                                            //  setAll(false);
                                        }}
                                    >
                                        <span className='text-lmd text-blue-600'>{t('all')}</span>
                                        <div className=' flex items-center justify-center pl-1 '>
                                            <IconBase icon='close-outline' size={'16px'} color={Colors.blue[600]} />
                                        </div>
                                    </button>
                                </div> :
                                <input className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent text-black text-md h-6  hover:none`} placeholder="Chọn" />}
                        </Dropdown>
                    </div>
                </div>}
                <div className="pt-2 w-full flex space-x-2 items-center">
                    <span className="w-[150px]">{t("order_apply")}:</span>
                    <SelectOrderApply />
                </div>
                <div className="w-full flex space-x-2 items-center">
                    <span className="w-[130px]" >{t("store_apply")}:</span>
                    <SelectGroupCustomerApply />
                </div>
                <div className="w-full flex space-x-2 items-center">
                    <span className="w-[200px]">{t("group_customer_apply")}:</span>
                    <SelectGroupCustomerApply />
                </div>
            </div>
            <div className="p-4 w-full">
                {data.type === PROMOTION_TYPE.DISCOUNT && <MethodDiscountPromotionContainer />}
                {data.type === PROMOTION_TYPE.DONATE_PRODUCT && <MethodDonatePromotionContainer />}
            </div>
        </div>
        <div className=" w-full justify-end flex space-x-3 border-y p-3">
            <ButtonBase label={t("cancel")!} size="xs" onClick={() => setCreateOrUpdate(false)} />
            <ButtonBase label={t("apply")!} size="xs" iconLeft="save" template="ActionBlue" onClick={() => setCreateOrUpdate(false)} />
        </div>
    </div>

})