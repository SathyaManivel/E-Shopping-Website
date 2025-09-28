export default function BooksComponent(props) {

    const {title , author, price, imageLink} = props.product;

    return (
        <div className='product'>
            <img src={imageLink} alt={title} />
            <p>
                <span className='product-details'>Title :</span>{title}
            </p>
            <p>
                <span className='product-details'>Author :</span>{author}
            </p>
            <p>
                <span className='product-details'>Price :</span>{price}
            </p>
        </div>
    )
}
