import { useState, useEffect } from 'react';
import NotesCRUD from '../../Section/sectionCRUD';
import './FormaEdit.css';

const FormEdit = ({ notion, onSave, onClose }) => {
    const [title, setTitle] = useState(notion.title);
    const [content, setContent] = useState(notion.content);
    const [color, setColor] = useState(notion.color);

    useEffect(() => {
        setTitle(notion.title);
        setContent(notion.content);
        setColor(notion.color);
    }, [notion]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await onSave(notion.id, { title, content, color });
            onClose();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="form-edit">
            <h2>Edit Notion</h2>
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
                <button type="submit" className="submit-button">Update Notion</button>
            </form>
        </div>
    );
};

export default FormEdit;