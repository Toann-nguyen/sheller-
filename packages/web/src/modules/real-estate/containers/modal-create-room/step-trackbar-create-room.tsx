import classNames from "classnames";
import { useTranslation } from "react-i18next";

export const StepTrackbarCreateRoom = ({ step }) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const dataStep = [
    { key: 1, label: t('room_type_and_quantity') },
    { key: 2, label: t('room_name') },
    { key: 3, label: t('complete') }
  ]

  return (
    <div className='flex items-center text-lxs text-gray-700'>
      {dataStep.map((item, index) =>
        <div key={index} className="flex flex-row items-center space-x-1">
          <div className={classNames('w-4 h-4 rounded-full flex items-center justify-center border border-gray-400',
            { ' bg-blue-600 border-0': (step! >= (item.key)) })}>
            <span className={classNames('text-sm text-gray-900',
              { ' text-white': (step! >= (item.key)) })}>
              {item.key}
            </span>
          </div>
          <span className={classNames('text-lxs',
            { ' text-blue-600': (step! >= (item.key)) }
          )}>
            {item.label}
          </span>
          {(item.key < dataStep?.length) &&
            <div className='w-[18px] border-b border-gray-500'></div>
          }
        </div>
      )}

    </div>
  )
}
