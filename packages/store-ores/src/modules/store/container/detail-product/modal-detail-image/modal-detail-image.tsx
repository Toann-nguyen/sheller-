

import { Modal } from 'antd';
import { useState } from 'react';

export const ModalDetailImage = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleModalOpen = () => {
    setModalVisible(true);
  };

  const handleModalClose = () => {
    setModalVisible(false);
  };

  return (
    <div>
      <button onClick={handleModalOpen}>
        Open
      </button>
      <Modal
        visible={modalVisible}
        onCancel={handleModalClose}
        footer={null}
        bodyStyle={{ height: '100vh', padding: 0 }}
        width="100%"
        style={{ top: 0 }}
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
        zIndex={50000}
      >
        {/* Nội dung modal ở đây */}
        <p>Hello! This is a full screen modal.</p>
        <p>You can put any content you want in here.</p>
      </Modal>
    </div>
  );
};
