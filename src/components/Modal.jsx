import React from 'react';
import Modal from 'react-modal';
import AccountHolder from './AccountHolder';
import "./modal.css";

Modal.setAppElement('#root'); 
export default function CustomModal({ isOpen, onRequestClose }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Account Holder Information"
      className="modal"
      overlayClassName="overlay"
    >
      <AccountHolder />
      <button onClick={onRequestClose}>Close</button>
    </Modal>
  );
}
