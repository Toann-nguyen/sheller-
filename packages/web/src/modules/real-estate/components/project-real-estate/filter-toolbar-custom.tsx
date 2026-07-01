import { useProjectRealEstateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonIcon } from 'web-components';


export const ProjectFilterToobarCustom = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { indexPage, pageSize, onRefresh, filter, total, onNext, onPrev, setGrid, isGrid, itemView } = useProjectRealEstateContext();
  let pageSizeTemp = pageSize * indexPage;
  if (pageSize * indexPage >= total) {
    pageSizeTemp = total;
  }
  let showIndexTemp = 1;
  if (indexPage > 1) {
    showIndexTemp = indexPage * pageSize - pageSize;
  }

  return (
    <div className='h-8 min-w-[440px] flex-none px-1.5 flex justify-end items-center bg-gray-50 border-b border-gray-100 text-gray-700'>
      {total > 0 && (
        <div className='flex flex-row items-center'>
          <span className='text-xs mr-2 text-gray-800'>
            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t('project')?.toLowerCase()}
          </span>
          <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
            disabled={indexPage === 1}
          />
          <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50 text'
            disabled={pageSize * indexPage >= total}
          />
          {!itemView && <>
            <ButtonIcon
              onClick={() => setGrid(false)}
              icon='numberedlist-outline'
              size='xs'
              className='bg-gray-50'
              color={isGrid ? Colors.gray[500] : Colors.blue[600]}
            />
            <ButtonIcon
              onClick={() => setGrid(true)}
              icon='grid'
              size='xs'
              className='bg-gray-50'
              color={isGrid ? Colors.blue[600] : Colors.gray[600]}
            />
          </>}
        </div>

      )}
    </div>
  );
});
