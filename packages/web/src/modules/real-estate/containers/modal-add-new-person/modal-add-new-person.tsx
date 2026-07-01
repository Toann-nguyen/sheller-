import { Modal } from "antd";
import { IStaffModel, ProjectRealEstateModelDetail } from "core-model";
import { useProjectRealEstateContext } from "core-modules";
import { RealEstateAPI } from "core-server";
import { observer, useLocalObservable } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { ModalAddNewPersonContent } from "./modal-add-new-person-content";
import './modal-add-new-person.css';

interface IProps {
  isOpenModal?: boolean;
  item: ProjectRealEstateModelDetail;
  setOpenModal: (value: boolean) => void;
}

export interface DataLocalAddNewPerson {
  user: IStaffModel[]
  total: number
  onClearData: () => void
  removeId: (id: string) => void
  addUser: (value: IStaffModel) => void
}

export const ModalAddNewPerson = observer(({ isOpenModal, setOpenModal, item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { onRefresh } = useProjectRealEstateContext()

  let dataLocal = useLocalObservable<DataLocalAddNewPerson>(() => ({
    user: [],
    total: 0,
    onClearData() {
      this.user = []
    },
    addUser(value: IStaffModel) {
      this.user = [...this.user, value]
    },
    removeId(id: string) {
      this.user = this.user.filter((x) => x.id !== id)
    }
  }))

  const onClear = () => {
    dataLocal.onClearData()
  }

  const checkBeforeUpdate = async () => {
    if (dataLocal.user.length === 0) {
      return Toast(t('please_select_person'), "error")
    }
    return true
  }

  const handleAddNewPerson = async () => {
    try {
      let check = await checkBeforeUpdate();
      if (!check) return
      let prams = {
        ids: dataLocal.user.map((x) => x.id) || [],
      }
      showLoading()
      let resApi = await RealEstateAPI.updatePropProjectCareUsers(item.id!, prams)
      if (resApi.Status) {
        Toast(resApi.Message || "", "success")
        onClear()
        onRefresh()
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
    className='modal-add-new-person'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('add_project_user_care')}</span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-full flex flex-col text-lmd text-gray-900 overflow-y-auto">
        {
          <ModalAddNewPersonContent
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
          label={t('complete') || ''}
          iconLeft="complete"
          onClick={() => handleAddNewPerson()}
          className="rounded-sm"
        />
      </div>
    </div>
  </Modal>
})


