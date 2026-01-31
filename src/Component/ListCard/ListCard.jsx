import Card from '../Card/Card';
import './ListCard.css';

const ListCard = ({notions, onDelete, onEdit, onUpdate}) => {


    return(
        <div className="list-card">
            {
                notions.map((note) => {
                    return <Card key={note.id} id={note.id} title={note.title} description={note.content} color={note.color} onDelete={onDelete} onEdit={onEdit} onUpdate={onUpdate} />
                })
            }
        </div>
    )
}

export default ListCard;