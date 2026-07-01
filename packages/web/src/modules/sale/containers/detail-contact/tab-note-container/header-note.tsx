import { NoteContactContextType } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";

export const HeaderNote = observer(({ context }) => {

    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { createNote, dataCreate, onDeleteNote, isCreate, resetForm, filter, onRefresh } = useContext(context) as NoteContactContextType;
    const [openModalDelete, setOpenModalDelete] = useState(false)

    const handleSubmit = async () => {
        showLoading();
        let rs = await createNote();
        hideLoading();
        if (!rs?.status) {
            Toast(rs?.msg, 'error')
        }
    }

    return (
        <div className="flex justify-between items-center border-b border-gray-100">
            <div className="p-3 border-r w-[240px] flex-none border-gray-100">
                <div
                    className={
                        'border border-gray-100 px-3 h-7 flex group-focus-within:border-blue-600 items-center rounded'
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} color={Colors.gray[700]} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={t("search")!}
                        onChange={debounce((value) => {
                            filter.query = value.target.value;
                            onRefresh()
                        }, 500)}
                    />
                </div>
            </div>
            <div className={`${isCreate ? 'flex items-center justify-between px-3 w-full' : 'px-3'}`}>
                {isCreate && (
                    <button
                        onClick={() => {
                            setOpenModalDelete(true)
                        }}
                        className="h-8 w-8 rounded-full text-gray-400 hover:bg-gray-100 hover:text-red-300 flex items-center justify-center"
                    >
                        <IconBase icon='delete-outline' size='16' color="currentColor" />
                    </button>
                )}
                <ButtonBase
                    template="ActionBlueOutline"
                    size="xxs"
                    label={t('add_new')!}
                    onClick={handleSubmit}
                />
            </div>
            {openModalDelete && <ModalConfirmationDelete
                setOpen={setOpenModalDelete}
                openModal={openModalDelete}
                modalLabel={t('notification')}
                modalTitle={t('note2')}
                modalContent={t('are_you_sure_you_want_to_delete_this_note')}
                modalCancel={t('cancel')}
                modalSave={t('confirm')}
                onClickSave={() => onDeleteNote(dataCreate.id || 0)}
            />
            }
        </div>
    )
})