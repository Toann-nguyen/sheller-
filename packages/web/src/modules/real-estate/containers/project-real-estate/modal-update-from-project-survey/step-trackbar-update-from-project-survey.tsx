import classNames from "classnames";
import { UPDATE_FROM_PROJECT_SURVEY_STEP } from "core-server";
import { useTranslation } from "react-i18next";

export const StepTrackbarUpdateFromProjectSurvey = ({ step }) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
    const dataStep = [
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.SELECT, label: t('select') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.INFORMATION, label: t('information_project_property') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.DIAGRAM, label: t('diagram') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.INTERIOR, label: t('interior') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.UTILITY, label: t('utility') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.LIMITATION, label: t('limitation') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.SERVICE, label: t('service') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.DETAIL, label: t('detail') },
        { key: UPDATE_FROM_PROJECT_SURVEY_STEP.COMPLETE, label: t('complete') }
    ]

    return (
        <div className='h-10 flex items-center text-lxs text-gray-700 border-b border-gray-100 justify-center'>
            {dataStep.map((item, index) =>
                <div key={index} className="flex flex-row items-center space-x-1 mr-1">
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
