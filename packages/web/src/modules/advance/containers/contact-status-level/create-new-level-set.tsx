import { Modal } from "antd";
import { isNullOrEmpty } from "core-common";
import { ContactLevelStatusContextType, useContactStatusLevelContext, useCreateContactStatusLevelSetContext } from "core-modules";
import { LeadLevelStatusHandleModel, ROOT_PARENT_ID } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, InputEditing, RadioGroup, Toast } from "web-components";
import { ListProductAddToLevelSet } from "./List-product-select-to-level-set/list-product-select";
import { ListStatusLevel } from "./list-status-level";
import { ModalAddStatusLevel } from "./modal-add-new-status-level/modal-add-status-level";
import { SwipperSelectCatogory } from "./swipper-select-catogory/list-categories-container";
const { confirm } = Modal

interface IProps {
    context: any
}
export const CreateNewContactStatusLevelSet = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(props.context) as ContactLevelStatusContextType;
    const { data, onClear, onCreateLevel, onCreateNewLevelSet, onUpdateLevelSet } = useCreateContactStatusLevelSetContext();
    const { isCreate } = useContactStatusLevelContext()

    const onClose = () => {
        onClear();
        setItemUpdate(undefined);
        setCreate(false);
    }

    const onSubmitData = async () => {
        try {
            let check1 = validateField()
            if(!check1) return
            let check2 = checkValidateLevel()
            if (check2) {
                showLoading()
                let res = await onCreateNewLevelSet();
                if (res.status) {
                    Toast(res.message || "", "success")
                    onClose()
                    onRefresh()
                } else {
                    Toast(res.message || "", "error")
                }
                hideLoading()
            }
        } catch (error) {
            console.log(error)
        }
    };

    const onWarningUpdate = () => {
        confirm({
            title: t("warning"),
            content: t("warning_update"),
            onOk() {
                onUpdateData()
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onUpdateData = async () => {
        try {
            let check1 = validateField()
            if(!check1) return
            let check2 = checkValidateLevel()
            if (check2) {
                let res = await onUpdateLevelSet();
                showLoading()
                if (res.status) {
                    Toast(res.message || "", "success")
                    onClose()
                    onRefresh()
                } else {
                    Toast(res.message || "", "error")
                }
                hideLoading()
            }
        } catch (error) {
            console.log(error)
        }
    };

    const isParentHasChild = () => {
        let pass = false
        let findItemCheck = data.flatLevel.find(el => Boolean(el.is_default) == true)
        let hasChild = data.flatLevel?.find(el => el.lead_level_parent_id == findItemCheck?.id)
        if(findItemCheck && hasChild) {
            return  pass = true
        } 
        if(findItemCheck && !hasChild) {
            return pass = false
        }
        return pass
    }

    const checkValidateLevel = () => {
        let pass = true
        if(data.levels.length == 0) {
            Toast(t("tracker_not_emty"), "error")
            return pass = false
        }
        if(data.flatLevel.every(el => Boolean(el.is_default) == false)) {
            Toast(t("please_select_default"), "error")
            return pass = false
        }
        if(isParentHasChild()) {
            Toast(t("can_set_default_to_parent_level"), "error")
            return pass = false
        }
        return pass
    }

    const validateField = () => {
        let pass = true
        data.errroLevelName = undefined
        if (isNullOrEmpty(data.level_set_name)) {
            data.errroLevelName = "error_level_set_name"
            pass = false
        }
        return pass
    }

    const onCreateNewLevel = async (provider: LeadLevelStatusHandleModel) => {
        try {
            if (provider.lead_level_parent_id == ROOT_PARENT_ID) {
                provider.lead_level_parent_id = undefined
            }
            let res = await onCreateLevel(provider)
            showLoading()
            if (res.status) {
                Toast(res.message || "", "success")
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="w-full">
            <div className="w-full px-3 py-3.5 border-b border-gray-100">
                <span className="text-llg font-medium">{t("new_status_set")}</span>
            </div>
            <div className="flex w-full flex-row  pt-3 items-center justify-between">
                <div className="w-8/12 flex flex-row space-x-2">
                    <span className="text-md flex-none pl-[37px]">{t("name")}</span>
                    <div className="w-1/2">
                        <InputEditing
                            placeholder={t("enter_name_status_set") || ""}
                            value={data.level_set_name}
                            onChange={(value) => data.level_set_name = value!}
                        />
                        {data.errroLevelName && <span className=' font-normal text-lsm text-red-300'>{t(data.errroLevelName)}</span>}
                    </div>
                </div>
                <div className="w-4/12 flex flex-row space-x-2 items-center j">
                    <span className="text-md">{t("status")}:</span>
                    <RadioGroup
                        size="xs"
                        primary
                        data={[
                            {
                                value: 1,
                                label: t("active")
                            },
                            {
                                value: 0,
                                label: t("lock")
                            }
                        ]}
                        value={data.isActive}
                        onChange={(value) => { data.isActive = value }}
                    />
                </div>
            </div>
            <div className="flex flex-col space-y-3 p-3">
                <span className="text-md">{t("apply")}</span>
                {
                    isCreate && <SwipperSelectCatogory
                        dataMenu={data.categoriesActive}
                    />
                }

                <div className="flex flex-row items-center">
                    <CheckBox
                        size="xs"
                        checked={data.isOnlyApplyWithCategory}
                        onChange={(value) => data.isOnlyApplyWithCategory = !data.isOnlyApplyWithCategory}
                    />
                    <span>{t("onlly_apply_with_catogory")}</span>
                </div>
            </div>

            <div className="flex flex-col space-y-3 p-3">
                {!data.isOnlyApplyWithCategory && <div className="w-full border border-gray-100">
                    <ListProductAddToLevelSet />
                </div>}


                {!data.isOnlyApplyWithCategory &&
                    <>
                        <div className="flex flex-row space-x-1">
                            <span className="text-md">{t("selectted")}:</span>
                            {data.listProductPath.length == 0 && <span className="text-md">{t("not_select")}</span>}
                        </div>
                        <div className="fex flex-col">
                            {data.listProductPath.length > 0 && data.listProductPath.map((el, idx) => (
                                <li key={idx} className="font-medium text-lmd">{el}</li>
                            ))}
                        </div>
                    </>
                }

                {data.isOnlyApplyWithCategory &&
                    <>
                        <div className="flex flex-row space-x-1">
                            <span className="text-md">{t("selectted")}:</span>
                            {data.categories_select.length == 0 && <span className="text-md">{t("not_select")}</span>}
                        </div>
                        <div className="fex flex-col">
                            {data.categories_select?.map((el, idx) => (
                                <li key={idx} className="font-medium text-lmd">
                                    {el.categories?.map((item, index) => (
                                        <span key={index}>{item?.name} {'>'} </span>
                                    ))}
                                    <span>{el?.name}</span>
                                </li>
                            ))}
                        </div>
                    </>
                }
            </div>

            <div className="flex flex-col space-y-3 p-3">
                <span className="text-md">{t("describe")}</span>
                <textarea
                    placeholder={t("enter_desciption") || ""}
                    value={data.discription}
                    onChange={(e) => data.discription = e.target.value}
                    className="outline-none border border-gray-100 px-2 p-3"
                />
            </div>
            <div className="flex flex-col space-y-2.5">
                <div className="flex flex-row justify-between items-center px-3">
                    <span className="text-md font-medium">{t("contact_status")}</span>
                    <ButtonBase
                        iconLeft="add-outline"
                        template="ActionBlueOutline"
                        size="small"
                        label={t("add_new_status") || ""}
                        onClick={() => { setIsModalOpen(true) }}
                    />
                </div>
                <div className="border-t border-gray-100">
                    <div className='flex flex-row px-3 py-2.5'>
                        <span className='text-lmd w-[20%]' >{t("status_name")}</span>
                        <span className='text-lmd text-start flex-1' >{t("default")}</span>
                        {/* <span className='text-lmd text-start flex-1' >{t("cross_pin")}</span>
                        <span className='text-lmd text-start flex-1' >{t("order")}</span>
                        <span className='text-lmd text-start flex-1' >{t("deposit")}</span>
                        <span className='text-lmd text-start flex-1' >{t("customer")}</span>
                        <span className='text-lmd text-start flex-1' >{t("contact")}</span>
                        <span className='text-lmd text-start flex-1' >{t("pass")}</span>
                        <span className='text-lmd text-start flex-1' >{t("check")}</span>
                        <span className='flex-[0.5]'></span> */}
                    </div>
                    {
                        data.levels && data.levels.length == 0 &&
                        <div className='w-full h-[200px] flex flex-row border-gray-100 border-t items-center justify-center'>
                            <span>{t("emty_status")}</span>
                        </div>
                    }
                    {data.levels && data.levels.length > 0 && <ListStatusLevel levelsData={data.levels} />}
                </div>

            </div>

            <div className="w-full py-2.5 px-3 flex flex-row justify-end border-y border-gray-100">
                <ButtonBase
                    template="ActionBase"
                    size="small"
                    label={t("cancel") || ""}
                    onClick={() => { onClose() }}
                />
                {itemUpdate ?
                    <ButtonBase
                        iconLeft="add-outline"
                        template="ActionBlue"
                        size="small"
                        label={t("update") || ""}
                        onClick={() => { onWarningUpdate() }}
                    />
                    :
                    <ButtonBase
                        iconLeft="save-outline"
                        template="ActionBlue"
                        size="small"
                        label={t("create_new") || ""}
                        onClick={() => { onSubmitData() }}
                    />
                }
            </div>
            <ModalAddStatusLevel
                type="create"
                onSubmit={provider => onCreateNewLevel(provider)}
                parent_level={[data.root_level, ...data.levels]}
                isOpenModal={isModalOpen}
                onCloseModal={setIsModalOpen}
            />
        </div>
    )
})
