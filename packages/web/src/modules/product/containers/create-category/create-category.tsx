import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Progress } from "antd";
import classNames from "classnames";
import { Controller, useForm } from "core-common";
import { SelectFileCase, UploadFileCase, useCreateCategoryContext } from "core-modules";
import { CategoryInfo, CreateCategoryObject, ImagesProductModel } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { ButtonBase, IconBase, ImageView, InputEditing, RadioGroup, Toast, WapperFocus } from "web-components";
import { ListCategory } from "../create-product/modal-choose-categories/list-category";

interface IProps {
  setCreate: (value: boolean) => void;
  setIdRefresh?: (value: any) => void
  itemUpdate?: CategoryInfo;
  setItemUpdate?: (value?: CategoryInfo) => void;
  dataMenuUpdate?: any[];
}

const resolver = classValidatorResolver(CreateCategoryObject)

export const CreateCategoryContainer = observer(({ setCreate, setIdRefresh, itemUpdate, setItemUpdate, dataMenuUpdate }: IProps) => {
  const [t, i18n, ready] = useTranslation('category', { keyPrefix: 'create_category' });
  const [listCategory, setlistCategory] = useState<any[]>([]);
  const [idSelected, setIdSelected] = useState<number>();
  const { data, onCreateCategory, clearData, initDataUpdate, onUpdateCategory } = useCreateCategoryContext();
  useEffect(() => {
    (async () => {
      if (!itemUpdate) return;
      await initDataUpdate(itemUpdate);
      setIdSelected(data?.parent_id)
    })()
  }, [itemUpdate])

  let {
    register,
    handleSubmit,
    control,
    reset,
    check,
    clearError,
    formState: { errors }
  } = useForm<CreateCategoryObject>({
    defaultData: data,
    resolver,
    validateOnBlur: true,
    onDataStatus: (validated: boolean) => {
    }
  })

  useEffect(() => {
    if (dataMenuUpdate) {
      setlistCategory(dataMenuUpdate?.filter(x => x?.name));
    }
  }, [dataMenuUpdate])

  const onCheck = useCallback(async () => {
    return check();
  }, [check]);

  const onSubmit = async () => {
    console.log(data, "Current form data before check");
    let checkValidate = await onCheck();
    console.log(checkValidate, "checkValidate result", errors);
    if (checkValidate) {
      clearError();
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

  const onUploadImage = async () => {
    const select_file_case = new SelectFileCase("image", false, ".jpg, .png, .jpeg");
    const files = await select_file_case.process();
    if (!files || files.length === 0) return;
    readFile(files[0]);
  }
  const readFile = (file) => {
    let item = new ImagesProductModel()
    item.image_link = URL.createObjectURL(file);
    item.id_mapping = v4();
    data.image = item;
    let uc = new UploadFileCase(file, file.name);
    uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
      if (resFile)
        item.id = resFile.id;
    })
  }

  return (
    <div className="w-full flex flex-col">
      <div className="flex flex-col space-y-3 px-3 py-[10px]">
        <div className="flex flex-row space-x-4">
          <div className="w-[130px] flex flex-none justify-end">
            <span className="font-medium text-llg text-black">{t('name')}:</span>
          </div>
          <div className="w-[430px]">
            <WapperFocus className='w-full' isFocus={errors.name?.errorFocus}>
              <Controller
                errorFocus={1}
                control={control}
                name={"name"}
                render={({ field: { onChange, onBlur, value } }) => {
                  return <InputEditing placeholder={t('enter_name') || ''}
                    value={value}
                    onChange={(value) => onChange(value)}
                    className="font-medium text-llg text-black placeholder:text-gray-500"
                  />
                }}
              />
            </WapperFocus>
            {errors.name?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.name?.message)}</span>}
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
              value={data?.is_active}
              className='text-md text-black'
              onChange={(value) => data.is_active = value}
            />
          </div>
        </div>
        <div className="flex flex-row space-x-4">
          <div className="w-[130px] flex flex-none justify-end">
            <span className="text-md text-black">{t('avatar')}:</span>
          </div>
          <div className="w-full flex flex-row items-center space-x-3">
            {data?.image &&
              <AvatarUpload />
            }
            {!data?.image &&
              <button className="flex flex-row items-center space-x-1" onClick={onUploadImage}>
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="text-lmd text-blue-400">{t('add_new')}</span>
              </button>
            }
            {errors.image?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.image?.message)}</span>}
          </div>
        </div>
      </div>

      <div className="w-full px-3 py-3">
        <div className="w-full border border-gray-100">
          <ListCategory classNameHeight=' h-[200px]'
            onChangeItem={(id) => {
              data.parent_id = id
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

const AvatarUpload = observer(() => {
  const [tCommon] = useTranslation('common');
  const { data } = useCreateCategoryContext();
  const progress = uploadProcessService.dataJob.find(x => x.id === data?.image?.id_mapping);

  const onChangeImage = async (item: ImagesProductModel) => {
    const select_file_case = new SelectFileCase("image", false, ".jpg, .png, .jpeg");
    const files = await select_file_case.process();
    if (!files || files.length === 0) return;
    item.image_link = URL.createObjectURL(files[0]);
    item.id_mapping = v4();
    let uc = new UploadFileCase(files[0], files[0].name);
    uploadProcessService.doJob(uc, true).then(async (resFile) => {
      item.id = resFile.id;
    })
  }

  const onReUpload = async () => {
    if (!progress) return;
    progress.progress = 0;
    progress.status = "new";
    const response: any = await new Promise((resolve, reject) => {
      uploadProcessService.queue.add(() => uploadProcessService.doJobInternal(progress.id, progress.job, resolve, reject))
    })
    if (response) {
      data!.image!.id = response.id;
    }
  }

  return <div>
    <button
      onClick={() => onChangeImage(data.image!)}
      className="w-[80px] h-[80px] group2 relative mr-[20px] mb-2 rounded-lg bg-gray-50 flex flex-col items-center justify-center">
      <ImageView id={data?.image?.id} src={data?.image?.image_link} className="object-contain w-[80px] h-[80px] rounded-lg" />
      <div className={classNames("group2-hover:visible invisible w-full h-[18px] rounded-b-lg z-50 flex flex-row items-center justify-center left-0 right-0 bottom-0 absolute bg-gray-300",
        // { "group2-hover:visible invisible": index == 0 }
      )}>
        <button className="flex justify-center items-center rounded-b-lg"
          onClick={(e) => {
            data.image = undefined
            e.stopPropagation();
          }}>
          <IconBase icon="delete-outline" size={12} color={"#fff"} />
        </button>
      </div>
      {progress && progress.status !== "success" &&
        <div className="w-full flex h-full items-center justify-center absolute bg-gray-50/50">
          <Progress type="circle" percent={progress.progress} size={20} />
        </div>
      }
      {progress && progress.status === "error" &&
        <button
          onClick={(e) => {
            onReUpload()
            e.stopPropagation();
          }}
          className="w-full flex h-full items-center justify-center absolute bg-gray-50/50">
          <span className="text-red-400 text-xs">{tCommon("try_again")}</span>
        </button>
      }
    </button>
  </div>
})
