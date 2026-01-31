import { useState } from 'react';
import FormAdd from '../FormAdd/FormAdd';
import './AddNotion.css';

const AddNotion = ({ onAdd }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleClose = (newNotion) => {
        setIsModalOpen(false);
        if (newNotion) {
            onAdd(newNotion);
        }
    };

    return (
        <>
            <button className='button-add' onClick={() => setIsModalOpen(true)}>
                +
            </button>

            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-button" onClick={() => setIsModalOpen(false)}>✕</button>
                        <FormAdd onClose={handleClose} />
                    </div>
                </div>
            )}
        </>
    );
};

export default AddNotion;