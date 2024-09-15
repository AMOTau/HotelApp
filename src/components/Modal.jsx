import React from 'react';
import Modal from 'react-modal';
import AccountHolder from './AccountHolder'; // Adjust the path as necessary
import "./modal.css";

Modal.setAppElement('#root'); // Set the root element for accessibility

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
