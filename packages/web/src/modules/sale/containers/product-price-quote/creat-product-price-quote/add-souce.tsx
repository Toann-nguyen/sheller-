import { TYPE_CONTACT_SELECT } from 'core-model'
import { ContactDetailProvider } from 'core-modules'
import React, { useEffect } from 'react'
import { DetailContactModal } from '../../modal-detail-contact/modal-detail-contact'

interface Iprops {
  onSelectted: (value: any, tabType?: TYPE_CONTACT_SELECT) => void
  tabType?: TYPE_CONTACT_SELECT[]
  id?: number
  type: "CONTACT" | "CUSTOMER"
  isActiveModal: boolean
}

export const AddSouceInProductQuote = ({
  onSelectted, id, tabType, type, isActiveModal
}: Iprops) => {
  const modalAddRef = React.useRef<any>(null)
  const [isOpen, setOpen] = React.useState<boolean>(false)

  useEffect(() => {
    setOpen(isActiveModal)
  }, [isActiveModal])

  useEffect(() => {
    if (isOpen && modalAddRef.current) {
      modalAddRef.current.open()
    } else if (!isOpen && modalAddRef.current) {
      modalAddRef.current.close()
    }
  }, [isOpen])

  return (
    <div>
      {isOpen && id && (
        <ContactDetailProvider id={String(id)} type={type}>
          <DetailContactModal
            onSelected={(value, typeKey) => {
              onSelectted(value, typeKey)
            }}
            type={tabType}
            ref={modalAddRef}
          />
        </ContactDetailProvider>
      )}
    </div>
  )
}