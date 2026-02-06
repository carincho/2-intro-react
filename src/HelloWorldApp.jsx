//No puede tener dos elementos principales
//{JSON.stringify(user)} Convierte a String

import PropTypes from 'prop-types';
import { Title } from './components/Title';
import { UserDetails } from './components/UserDetails';
import { Book } from './components/Book';

export const HelloWorldApp = ({user, id, title, book}) => { //export function HelloWorld(props) con props

    console.log(title);
    // const name = 'Carincho';
    return(
        <>
        
            <Title title={title} />
            <UserDetails user={user} id={id} />
            <Book book={book} />
        </>
);

}

//Siempre va despues de la funcion
HelloWorldApp.propTypes = {
    title: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    user: PropTypes.string.isRequired
}

// PRIMERO POR DEFECTO Y LUEGO PROPTYPES
HelloWorldApp.defaultProps = {
    title: 'Hola Mundo DEFAULT',
    id: 2,
    user: 'Usuario',
    book: 'No hay libro'
}