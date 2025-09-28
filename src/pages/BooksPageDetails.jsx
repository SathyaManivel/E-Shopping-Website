import { books } from '../data/dataset';
import { useParams } from 'react-router-dom';
import BooksComponent from '../components/BooksComponent';

export default function BooksPageDetails() {

    const { id } = useParams();
    const items = books.find((x) => x.id === +id);

    if (!items) {
        return <div>
            <h1>Invalid not found!</h1>
        </div>
    }

    return (
        <div className='side-bar'>
            <h1>Product Details</h1>
            <div className='sidebar-content'> </div>
            <BooksComponent product={items}/>
        </div>
    )
}
