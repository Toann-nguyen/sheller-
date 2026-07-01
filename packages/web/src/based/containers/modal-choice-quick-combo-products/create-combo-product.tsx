import { Dropdown, MenuProps, Modal } from "antd";
import classNames from "classnames";
import { IngredientProductModel } from "core-model";
import { WarehouseComboProductsContext, WarehouseComboProductsContextType, WarehouseComboProductsProvider, useCreateComboProductContext } from "core-modules";
import { UnitsCreateProduct } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CountingUnitsTable } from "src/modules/product/components/counting-units-table";
import { ModalChooseCategories } from "src/modules/product/containers/create-product/modal-choose-categories/modal-choose-categories";
import { SelectUnitsCreateProductContainer } from "src/modules/product/containers/select-units-container";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, InputLabel, RadioGroup, Toast } from "web-components";
import { BaseListLocal } from "../base-list-local";
import { CreateComboProductImages } from "./create-combo-product-images";
import { ItemProductInCombo } from "./item-product-in-combo";
import { ToolbarComboProduct } from "./toolbar-combo-product";

interface IProps {
    onClose: () => void;
}

export const CreateComboProduct = observer(({ onClose }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: "create_combo_modal" });
    const { data, onSubmit } = useCreateComboProductContext();
    const [closeModal, onCloseModal] = useState<boolean>(false);

    const onCreate = async () => {
        let res = await onSubmit();
        if (res.status) {
            Toast(t(res.message!), "success")
            onClose();
        } else {
            Toast(res.message!, "error")
        }
    }

    const menus: MenuProps['items'] = [
        {
            key: 'default',
            label: t('set_default')
        },
        {
            key: 'delete',
            label: t('delete')
        },
    ];

    const addUnit = (item) => {
        let newUnit = new UnitsCreateProduct();
        newUnit.counting_unit = item;
        data!.units = [...data?.units!, newUnit]
        data!.units[0]!.qty = 1;

        let itDefault = data.units.find(x => x.is_default == true);
        if (!itDefault) {
            data!.units[0]!.is_default = true;
        }
    }

    const onSelectType = (key, item) => {
        if (key == 'delete') {
            data.units = data.units?.filter(x => x !== item)
        } else {
            let itOldDefault = data.units?.findIndex(x => x.is_default == true);
            if (itOldDefault! > -1 && data?.units) {
                data.units[itOldDefault!].is_default = false;
            }
            let itNewDefault = data.units?.findIndex(x => x == item);
            if (itNewDefault! > -1 && data?.units) {
                data.units[itNewDefault!].is_default = true;
            }
        }
    }

    return (
        <div className='w-full h-[580px] py-3 relative'>
            <div className="flex flex-col h-full overflow-y-auto">
                <div className="flex px-2 space-x-2">
                    <div className="w-2/3 space-y-1 flex flex-col">
                        <InputLabel
                            label={t('name_combo_new')}
                            placeholder={t('placeholder_name_combo_new')}
                            size='large'
                            value={data.name}
                            onChange={(value) => { data.name = value }}
                        />
                        <div className="w-2/3 space-x-2 flex-none flex flex-row items-center">
                            <span className='w-[130px] flex-none flex flex-row justify-end '>{t("category")}</span>
                            <button className={classNames("w-full flex flex-row space-x-1 border-b-[1px] border-gray-100",
                                { ' justify-between': data.category_data?.length === 0 }
                            )}
                                onClick={() => onCloseModal(true)}
                            >
                                {data.category_data?.length === 0 &&
                                    <>
                                        <span className="text-md text-gray-400">{t('choice_category')}</span>
                                        <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                                    </>
                                }
                                {data.category_data && data.category_data?.length > 0 && data.category_data?.map((it, i) =>
                                    <span className="text-black text-md">{it?.name} {i < data.category_data!.length - 1 ? ' > ' : ''}</span>
                                )}
                            </button>
                        </div>
                        <div className="flex px-[33px]">
                            <span>{t("type_combo_new")}: </span>
                            <RadioGroup
                                value={data.is_service}
                                data={[{ value: 1, label: t("radio_combo_service") },
                                { value: 0, label: t("radio_combo_nomal") }]}
                                onChange={(value) => data.is_service = value}
                            />
                        </div>
                        <InputLabel
                            label={t('sku')}
                            placeholder={t('placeholder_sku')}
                            size='medium'
                            value={data.sku}
                            // error={errors.name?.message ? t(errors.name.message)! : undefined}
                            onChange={(value) => { data.sku = value }}
                        />
                        <InputLabel
                            label={t('barcode')}
                            placeholder={t('placeholder_barcode')}
                            size='medium'
                            value={data.barcode}
                            // error={errors.name?.message ? t(errors.name.message)! : undefined}
                            onChange={(value) => { data.barcode = value }}
                        />

                    </div>
                    <div className="w-1/3 flex flex-col items-center">
                        <CreateComboProductImages />
                    </div>
                </div>
                <div className="flex flex-col px-3">
                    <div className="w-full flex flex-row items-center space-x-3">
                        <div className="flex flex-none">
                            <span className="font-medium text-lmd text-gray-900">{t('list_product_unit')}:</span>
                        </div>
                        {data?.units?.map((itUnit, ind) =>
                            <Dropdown
                                trigger={["click"]}
                                menu={{
                                    items: menus.filter(x => itUnit.is_default ? x?.key !== 'default' : x),
                                    selectable: true,
                                    onClick: ({ key }) => {
                                        onSelectType(key, itUnit)
                                    }
                                }}
                            >
                                <button key={ind} className={classNames("flex items-center justify-center px-2 py-[2px] border border-green-500",
                                    { 'bg-green-500': itUnit?.is_default }
                                )}>
                                    <span className={classNames("text-lxs text-green-500", { 'text-white': itUnit?.is_default })}>{itUnit?.counting_unit?.name}</span>
                                </button>
                            </Dropdown>
                        )}
                        <div className="flex flex-row space-x-2 items-center ">
                            <SelectUnitsCreateProductContainer
                                placeholder={t('add_unit') || ''}
                                onSelect={(value) => addUnit(value)}
                                excludeIds={data?.units?.map(x => x.counting_unit?.id!)}
                            />
                            {/* {errors.units?.message && <span className='flex-none font-normal text-lsm text-red-300'>{t(errors.units?.message)}</span>} */}
                        </div>
                    </div>

                    {data?.units?.length! > 0 &&
                        <CountingUnitsTable units={data?.units} boxTemplate={true} is_service={data?.is_service} />
                    }
                </div>

                <div className="pt-5 px-4 text-llg font-medium">
                    <span>{t('one_combo')}</span>
                </div>

                <div className="pt-3 pb-10">
                    <WarehouseComboProductsProvider
                        data={data.ingredient_products}
                    >
                        <BaseListLocal<IngredientProductModel, WarehouseComboProductsContextType>
                            context={WarehouseComboProductsContext}
                            renderToolbar={<ToolbarComboProduct
                                is_service={data.is_service}
                                context={WarehouseComboProductsContext} />}
                            renderItem={(item, index) => {
                                return <ItemProductInCombo item={item} key={Math.random()} context={WarehouseComboProductsContext} />
                            }}
                            label={t("product")!}
                        />
                    </WarehouseComboProductsProvider>
                </div>
            </div>
            <div className=" absolute bottom-0 inset-x-0 z-[9999] bg-white flex justify-end border-t px-2 py-2 space-x-2 items-center">
                <ButtonBase template="ActionBase" size='xs' label={t("back")!}
                    onClick={onClose}
                />
                <ButtonBase iconLeft="complete" size='xs' template="ActionBlue" label={t("success")!}
                    onClick={onCreate}
                />
            </div>
            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                // onCancel={() => {
                //     onCloseModal(false);
                // }}
                className='ant-choose-categories'
            >
                <ModalChooseCategories onCloseModal={(value) => onCloseModal(value)}
                    onSelected={(categories) => {
                        data.category_data = categories;
                        data.category = categories?.map(x => x.parentId)
                    }}
                    categories={data.category}
                />
            </Modal>
        </div>
    );
})