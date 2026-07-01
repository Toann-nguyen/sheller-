import { isNullOrEmpty } from "core-common";
import { useCreateCategoryBillContext } from "core-modules";
import { AccountingCategoryInfo } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, InputEditing, RadioGroup, Toast } from "web-components";
import { ListCategory } from "../modal-choose-categories/list-category";

interface IProps {
  setCreate: (value: boolean) => void;
  setIdRefresh?: (value: any) => void
  itemUpdate?: AccountingCategoryInfo;
  setItemUpdate?: (value?: AccountingCategoryInfo) => void;
  dataMenuUpdate?: any[];
}

export const CreateCategoryContainer = observer(({ setCreate, setIdRefresh, itemUpdate, setItemUpdate, dataMenuUpdate }: IProps) => {
  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'create_category' });
  const [listCategory, setlistCategory] = useState<any[]>([]);
  const [idSelected, setIdSelected] = useState<number>();
  const { data, onCreateCategory, clearData, initDataUpdate, onUpdateCategory } = useCreateCategoryBillContext();
  useMemo(async () => {
    if (!itemUpdate) return;
    await initDataUpdate(itemUpdate);
    setIdSelected(data?.parent_id)
  }, [itemUpdate])

  useEffect(() => {
    if (dataMenuUpdate) {
      setlistCategory(dataMenuUpdate?.filter(x => x?.name));
    }
  }, [dataMenuUpdate])

  const onCheck = async () => {
    let pass = true;
    data.error_name = undefined;
    if (isNullOrEmpty(data.name)) {
      data.error_name = 'error_name';
      pass = false;
    }
    return pass
  }

  const onSubmit = async () => {
    let checkValidate = await onCheck();
    console.log(data);
    if (checkValidate) {
      let res;
      if (data.id) {
        res = await onUpdateCategory();
      } else {
        res = await onCreateCategory();
      }

      if (res.status) {
        if (data.id)
          Toast(t("update_success"), 'success');
        else {
          Toast(t("create_success"), 'success');
        }
        setCreate(false);
        clearData()
        setItemUpdate && setItemUpdate(undefined)

        if (setIdRefresh) {
          setIdRefresh(undefined)
          setTimeout(() => {
            setIdRefresh(res.data.id)
          }, 500)
        }
      } else {
        Toast(res.message, 'error');
      }
    }
  }

  return (
    <div className="w-full flex flex-col">
      <div className="flex flex-col space-y-3 px-3 py-[10px]">
        <div className="flex flex-row space-x-4">
          <div className="w-[130px] flex flex-none justify-end">
            <span className="font-medium text-llg text-black">{t('name')}:</span>
          </div>
          <div className="w-[430px]">
            <InputEditing placeholder={t('enter_name') || ''}
              value={data.name}
              onChange={(value) => data.name = value}
              className="font-medium text-llg text-black placeholder:text-gray-500"
            />
            {data.error_name && <span className=' font-normal text-lsm text-red-300'>{t(data.error_name)}</span>}
          </div>
        </div>
        <div className="flex flex-row space-x-4">
          <div className="w-[130px] flex flex-none justify-end">
            <span className="text-md text-black">{t('status')}:</span>
          </div>
          <div className="w-full">
            <RadioGroup
              data={[
                {
                  label: t('lock'),
                  value: 0
                },
                {
                  label: t('unlock'),
                  value: 1
                }
              ]}
              value={data?.status}
              className='text-md text-black'
              onChange={(value) => data.status = value}
            />
          </div>
        </div>
      </div>

      <div className="w-full px-3 py-3">
        <div className="w-full border border-gray-100">
          <ListCategory classNameHeight=' h-[200px]'
            onChangeItem={(item) => {
              data.parent_id = item.id
              data.type = item.type
            }}
            onCallbackParentId={idSelected => setIdSelected(idSelected)}
            numberCol={3.5}
            parent_id={data?.parent_id}
            listSelected={(value) => setlistCategory && setlistCategory(value)}
            dataMenuUpdate={dataMenuUpdate}
            className='pl-6 pr-4'
          />
        </div>
      </div>

      <div className='flex-none h-[52px] w-full flex items-center border-y-[1px] border-gray-100'>
        <div className="w-1/2 flex flex-row space-x-1 px-3">
          <span className="">{t('belong_to_category')}: </span>
          {listCategory?.length === 0 &&
            <span className="text-gray-900 font-medium">{t('not_select')}</span>
          }
          {(listCategory && listCategory?.length > 0) && listCategory?.map((it, i) =>
            <span className="text-gray-900 font-medium">{it?.name} {i < listCategory?.length - 1 ? ' > ' : ''}</span>
          )}
        </div>
        <div className='w-1/2 flex flex-row justify-end items-center h-full  space-x-2 px-3'>
          <ButtonBase label={t('cancel') || ''} size='xs'
            onClick={() => {
              setCreate(false);
              clearData();
              setItemUpdate && setItemUpdate(undefined);
            }}
          />
          <ButtonBase
            template='ActionBlueOutline'
            size='xs'
            label={t('save') || ''}
            onClick={onSubmit}
          />
        </div>
      </div>
    </div>
  )
})
