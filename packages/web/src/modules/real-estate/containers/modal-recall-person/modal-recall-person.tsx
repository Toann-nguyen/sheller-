import { Modal } from "antd";
import { ProjectRealEstateModelDetail } from "core-model";
import { RealEstateAPI } from "core-server";
import { observer, useLocalObservable } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ModalRecallPersonContent } from "src/modules/real-estate/containers/modal-recall-person/modal-recall-person-content";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import './modal-recall-person.css';

interface IProps {
  isOpenModal?: boolean;
  item: ProjectRealEstateModelDetail;
  setOpenModal: (value: boolean) => void;
}

export interface DataLocal {
  note: string
  ids: number[]
  setId(data: number): void;
  removeId(data: number): void;
}

export const ModalRecallPerson = observer(({ isOpenModal, setOpenModal, item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });

  const dataLocal = useLocalObservable(() => ({
    note: "",
    ids: [] as number[],
    setId(data: number) {
      this.ids.push(data)
    },
    removeId(data: number) {
      this.ids = this.ids.filter(x => x !== data)
    },
    onClearData() {
      this.note = ""
      this.ids = []
    }
  }))

  const onClear = () => {
    dataLocal.onClearData()
  }

  const checkBeforeUpdate = async () => {
    if (dataLocal.ids.length === 0) {
      return Toast(t('please_select_person'), "error")
    }
    return true
  }

  const handleReacall = async () => {
    try {
      let check = await checkBeforeUpdate();
      if (!check) return
      let prams = {
        ids: dataLocal.ids,
        note: dataLocal.note
      }
      showLoading()
      let resApi = await RealEstateAPI.revokePropProjectCareUsers(item.id!, prams)
      if (resApi.Status) {
        Toast(resApi.Message || "", "success")
        onClear()
        setOpenModal(false)
      } else {
        Toast(resApi.Message || "", "error")
      }
      hideLoading()
    } catch (error) {
      console.log(error)
    }


  }

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-recall-person'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('recall_the_person_in_charge_of_the_project')}</span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-full flex flex-col text-lmd text-gray-900 overflow-y-auto">
        {
          <ModalRecallPersonContent
            item={item}
            dataLocal={dataLocal}
          />
        }
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase
          label={t('cancel') || ''}
          size='xs'
          onClick={() => setOpenModal(false)}
          className="rounded-sm"
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('recall') || ''}
          iconLeft="complete"
          onClick={() => handleReacall()}
          className="rounded-sm"
        />
      </div>
    </div>

  </Modal>
})


