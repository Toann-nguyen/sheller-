import { Modal } from "antd";
import { ProjectRealEstateModelDetail } from "core-model";
import { useCreateMiningApprosalContext } from "core-modules";
import { STEP_CREATE_MINING } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { TabsMiningProposalContent } from "src/modules/real-estate/containers/modal-mining-proposal/tabs-mining-proposal-content";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { ItemDetailProjectV2 } from "../../components/mining-approsal/common/item-detail-project-v2";
import "./modal-mining-proposal.css";
import { TabCompleteCreateMining } from "./tab-complete";


interface IProps {
  isOpenModal?: boolean;
  item?: ProjectRealEstateModelDetail
  setOpenModal: (value: boolean) => void;
}

export const ModalMiningProposalContainer = observer(({ isOpenModal, setOpenModal, item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [t2] = useTranslation("real_estate", { keyPrefix: "list" })
  const { data, onValidate, onCreate, onClear, stepCreate, setStepCreate } = useCreateMiningApprosalContext()

  const handleCreateProject = async () => {
    if (stepCreate === STEP_CREATE_MINING.MAKE_BILL) {
      setStepCreate(stepCreate + 1)
    }
    if (stepCreate === STEP_CREATE_MINING.APPROVAL) {
      try {
        showLoading()
        const rs = await onCreate();
        if (rs.status) {
          Toast(rs.message || "", "success")
          setStepCreate(stepCreate + 1)
        } else {
          Toast(rs.message || "", "error")
        }
        hideLoading()

      } catch (error) {
        console.log(error)
      }
    }
    if (stepCreate === STEP_CREATE_MINING.COMPLETE) {
      onClose()
    }
  }

  const handlePrev = async () => {
    if (stepCreate == STEP_CREATE_MINING.MAKE_BILL) {
      onClose()
    }
    if (stepCreate === STEP_CREATE_MINING.APPROVAL) {
      setStepCreate(stepCreate - 1)
    }
    if (stepCreate === STEP_CREATE_MINING.COMPLETE) {
      onClose()
    }
  }

  const onClose = () => {
    setOpenModal(false)
    onClear()
    // onRefresh()
  }

  useEffect(() => {
    if (item) {
      data.project_id = item?.id
    }
  }, [JSON.stringify(item)])

  const renderCat = (idCat) => {
    switch (idCat) {
      case 1:
        return <div className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
          <IconBase icon="penthouse-outline" size={16} color="currentColor" />
          <span>{t('penhouse')}</span>
        </div>
      case 2:
        return <div className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
          <IconBase icon="penthouse-outline" size={16} color="currentColor" />
          <span>{t('penhouse')}</span>
        </div>
      default:
        return undefined
    }
  }

  return (
    <Modal
      closable={false}
      open={isOpenModal}
      footer={null}
      onCancel={() => {
        setOpenModal(false);
      }}
      className='modal-mining-proposal'
    >
      <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
        <div className='flex-none h-[52px] w-full'>
          <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('mining_proposal')}</span>
            <button onClick={() => setOpenModal(false)}
            >
              <IconBase icon='close-outline' size={20} color={Colors.black} />
            </button>
          </div>
        </div>
        <div className="w-full h-full flex flex-col text-lmd overflow-y-auto">
          <ItemDetailProjectV2  project_id={item?.id} />
          <div className="w-full h-full">
            {(stepCreate === STEP_CREATE_MINING.MAKE_BILL || stepCreate === STEP_CREATE_MINING.APPROVAL) &&
              <TabsMiningProposalContent data={data} />
            }
            {stepCreate === STEP_CREATE_MINING.COMPLETE && <TabCompleteCreateMining />}
          </div>
        </div>

        <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
          {!(stepCreate === STEP_CREATE_MINING.COMPLETE) &&
            <ButtonBase
              label={stepCreate === STEP_CREATE_MINING.MAKE_BILL ? t2('close')! : t2('before')!}
              size='xs'
              onClick={() => handlePrev()}
              template='ActionBase'
              className="rounded-sm"
            />
          }
          <ButtonBase
            label={stepCreate === STEP_CREATE_MINING.COMPLETE ? t2("close")! : t2("continue")!}
            size='xs'
            onClick={() => { handleCreateProject() }}
            template={"ActionBlue"}
            iconLeft={stepCreate === STEP_CREATE_MINING.COMPLETE ? "close-outline" : "arrowright"}
            className="rounded-sm"
          />
        </div>
      </div>
    </Modal>
  )

})


