import { Modal } from "antd"
import { StatusAdvance } from "core-assets"
import { LeadLevelSetModel } from "core-model"
import { ContactLevelStatusContextType, ContactStatusLevelContext, ContactStatusLevelProvider, useContactDetailContext } from "core-modules"
import { observer } from "mobx-react"
import { forwardRef, useImperativeHandle, useState } from "react"
import { useTranslation } from "react-i18next"
import { BaseList2 } from "src/based/containers/base-list-2"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, Toast } from "web-components"
import { Header } from "./header"
import { ItemTracker } from "./item-tracker"
import "./modal-add-tracker.css"

interface Iprops {
}

export const ModalAddTracker = observer(forwardRef(({ }: Iprops, ref) => {
    const [close, setClose] = useState(false)
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [data, setData] = useState<LeadLevelSetModel[]>([])
    const { trackers, asignTrackerToLeadAndCustomer } = useContactDetailContext();

    const onClear = () => {
        setClose(false)
        setData([])
    }

    const onCnacelHandler = () => {
        onClear()
    }

    useImperativeHandle<any, any>(ref, () => ({
        close: () => onCnacelHandler(),
        open: () => setClose(true),
    }), [])

    const onConfirmHandler = async (levelSet) => {
        try {
            let trackerId: number[] = []
            if (levelSet.length > 0) {
                levelSet.forEach((item) => {
                    if (!!trackers?.find(el => el.tracker?.id == item?.id)) {
                    } else {
                        trackerId.push(item?.id!)
                    }
                })
            }
            if (trackerId.length > 0) {
                showLoading()
                let resApi = await asignTrackerToLeadAndCustomer(trackerId)
                if (resApi.status) {
                    Toast(resApi.message || "", 'success')
                    onClear()
                } else {
                    Toast(resApi.message || "", 'error')
                }
                hideLoading()
            }

            if (trackerId.length == 0) return Toast(t("error_select_tracker"), 'error')
        } catch (error) {

        }
    }

    const dataSort = [
        {

            key: '-' + StatusAdvance.created_at,
            label: t('new_old') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('old_new') || ''
        }
    ];

    return (
        <Modal
            closable={false}
            open={close}
            footer={null}
            onCancel={() => onCnacelHandler()}
            width={"80%"}
            className="ant-mutiple-select-tracker"
        >
            <div className="w-full h-[600px]">
                <ContactStatusLevelProvider
                    onSelect={setData}
                >
                    <BaseList2<LeadLevelSetModel, ContactLevelStatusContextType>
                        header={<Header onClose={() => onCnacelHandler()} />}
                        renderItem={(item, index) => <ItemTracker item={item} key={index} context={ContactStatusLevelContext}
                            trackers={trackers}
                            
                        />}
                        context={ContactStatusLevelContext}
                        label={t('tracker_set') || ''}
                        dataSort={dataSort}
                    />
                </ContactStatusLevelProvider>
            </div>
            <div className="w-full flex flex-row items-center justify-end py-2 px-3 space-x-2 border-t border-gray-100">
                <ButtonBase
                    size="small"
                    template="ActionBase"
                    label={t('cancel') || ''}
                    onClick={() => onCnacelHandler()}
                />
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    label={t('confirm') || ''}
                    onClick={() => onConfirmHandler(data)}
                />
            </div>
        </Modal>
    )
}))