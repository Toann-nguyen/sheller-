import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

export const StepTrackbarCreateProject = ({ step }) => {
  const [t,] = useTranslation("real_estate", { keyPrefix: "detail" });
  const dataStep = [
    { key: 1, label: t('overview') },
    { key: 2, label: t('survey_objectives_and_plans') },
    { key: 3, label: t('complete') },
  ]

  return (
    <div className="flex flex-none flex-row space-x-1 mt-0.5">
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
