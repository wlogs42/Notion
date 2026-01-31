import { NavLink } from 'react-router-dom';
import './Header.css';


const Header = () => {
    return(
        <header className="header">
            <NavLink to="/about" className="navlink-header">About</NavLink>

            <NavLink to="/notions" className="navlink-header ">Notes</NavLink>

            <NavLink to="/todo" className="navlink-header">To Do</NavLink>
            <hr />
        </header>
    )
}

export default Header;