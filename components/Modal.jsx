import './Modal.scss';

/**
 * 
 * @param {String} title Modal title
 * @param {Function} onClose Called on close button click
 *
 * @returns 
 */
const Modal = ({className, title, onClose, children}) => {
  return (
    <div className={'modal-panel ' + className}>
      <div className='modal-overlay' onClick={onClose}></div>
      <div className='modal-box'>
        <div className='modal-header'>
          <div className='modal-title'>{title}</div>
          <button className='modal-close' onClick={onClose}>x</button>
        </div>
        <div className='modal-content'>
          {children}
        </div>
        <div className='modal-footer'></div>
      </div>
    </div>
  )
};

export default Modal;
