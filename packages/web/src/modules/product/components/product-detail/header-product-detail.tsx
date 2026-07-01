import { useProductDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { ButtonAdd, IconBase } from "web-components";
import { ModalConfirmationProductDetail } from "./modal-confirmation.tsx/modal-confirmation-product-detail";

export const HeaderProductDetail = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    const [openModal, setOpenModal] = useState(false);
    let { id } = useParams();
    const navigate = useNavigate()
    const { dataDetail } = useProductDetailContext()

    const handleClickActionUpdatePrice = () => {
        navigate("/product/setting_price", { state: { id: id } })
    }


    const handleUpdateInformation = () => {
        navigate("/product/product_list", { state: { id: id } })
    }
    return (
        <div className="w-full flex items-center justify-between px-3 py-[14px] border-b border-gray-100">
            <div className="">
                <span className="text-llg font-medium text-gray-900">{t('product')} / {t('detail')} / {dataDetail?.name}</span>
            </div>
            <ButtonAdd
                iconLeft={"pricing-outline"}
                label={t("update_price")!}
                template='ActionBlueOutline'
                menus={[
                    {
                        key: 0,
                        icon: <IconBase icon='edit-outline' size={'16px'} />,
                        label: t("update_information"),
                        onClick: () => {
                            handleUpdateInformation()
                        },
                    },
                    // {
                    //     key: 1,
                    //     icon: <IconBase icon='checkinventory-outline' size={'16px'} />,
                    //     label: t("check_inventory"),
                    //     onClick: () => {
                    //         setOpenModal(true);
                    //     },
                    // },

                    // {
                    //     key: 2,
                    //     icon: <IconBase icon='order-outline' size={'16px'} />,
                    //     label: t("order"),
                    //     onClick: () => {
                    //         setOpenModal(true);
                    //     },
                    // },
                    // {
                    //     key: 3,
                    //     icon: <IconBase icon='addcampaign-outline' size={'16px'} />,
                    //     label: t("create_a_campaign"),
                    //     onClick: () => {
                    //         setOpenModal(true);
                    //     },
                    // },
                    // {
                    //     key: 4,
                    //     icon: <IconBase icon='addcampaign-outline' size={'16px'} />,
                    //     label: t("add_to_campaign"),
                    //     onClick: () => {
                    //         setOpenModal(true);
                    //     },
                    // },
                    // {
                    //     key: 5,
                    //     icon: <IconBase icon='pause-outline' size={'16px'} />,
                    //     label: t("temporarily_suspend_business"),
                    //     onClick: () => {
                    //         setOpenModal(true);
                    //     },
                    // }
                ]}
                onClick={() => {
                    handleClickActionUpdatePrice()
                }}
            />
            {
                openModal && <ModalConfirmationProductDetail
                    setOpen={setOpenModal}
                    open={openModal}
                    modalLabel={t('notification')}
                    modalTitle={t('note')}
                    modalContent={t('are_you_sure_you_want_to_temporarily_stop_selling_this_product ?')}
                    btnCancel={t('cancel') || undefined}
                    btnSubmit={t('confirm')}
                />
            }
        </div>
    )
}
)