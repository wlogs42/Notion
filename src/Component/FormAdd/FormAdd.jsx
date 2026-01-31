import { useState } from 'react';
import NotesCRUD from '../../Section/sectionCRUD';
import './FormAdd.css';

const FormAdd = ({ onClose }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [color, setColor] = useState('#6c63ff');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await NotesCRUD.create({ title, content, color });
            onClose(response.data); 
            setTitle('');
            setContent('');
            setColor('#6c63ff');
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="form-add">
            <h2>Add New Notion</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Title"
                    className="input-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Content"
                    className="input-content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                ></textarea>
                <input
                    type="color"
                    className="input-color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                />
                <button type="submit" className="submit-button">Add Notion</button>
            </form>
        </div>
    );
};

export default FormAdd;