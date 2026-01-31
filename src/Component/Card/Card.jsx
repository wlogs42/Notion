import './Card.css';


const Card = ({ id, title, description, color, onDelete, onEdit, onUpdate }) => {

    return(
        <div className="card">
            <h2>{title}</h2>
            <p>{description}</p>
            <div className='div-conteiner'>
                <div className="color-box" style={{ backgroundColor: color }}></div>
                <div className='div-but-funk'>
                    <div className='funk-div' onClick={() => onEdit({id, title, content: description, color})}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-refresh-ccw" viewBox="0 0 24 24">
                        <polyline points="1 4 1 10 7 10"></polyline>
                        <polyline points="23 20 23 14 17 14"></polyline>
                        <path d="M20.49 9A9 9 0 0 0 5.91 5.64L1 10"></path>
                        <path d="M3.51 15A9 9 0 0 0 18.09 18.36L23 14"></path>
                        </svg>
                    </div>
                    <div className='delete-div' onClick={() => {onDelete(id)}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" classname="bi bi-trash" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                        </svg>
                    </div>
                    
                </div>
            </div>

            
            
        </div>
    )
}

export default Card;