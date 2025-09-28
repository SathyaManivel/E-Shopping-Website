import { useParams } from "react-router-dom";
import { electronics } from "../data/dataset";
import ElectronicsComponent from "../components/ElectronicsComponent";

export default function ElectronicDetailsPage() {

  const { id } = useParams() //useParams() - used to extract id from where we passed
  const items = electronics.find((x) => x.id === +id) //If we extract "id" from router, it will be the string So to change integer use '+'

  if (!items) {
    return <div>
      <h1>Item not found</h1>
    </div>
  }

  // Using Components
  return (
    <div className="sidebar">
      <h1>Product Details</h1>
      <div className="sidebar-content">
        <ElectronicsComponent product={items} />
      </div>
    </div>
  )

  // return (
  //   <div className="sidebar">
  //     <h1>Product Details</h1>
  //     <div className="sidebar-content">
  //       <div className="product">
  //         <img src={items.imageLink} alt={items.name} />
  //         <p>
  //           <span className="product-details">Product :</span>{items.name}
  //         </p>
  //         <p>
  //           <span className="product-details">Price :</span>{items.price}
  //         </p>
  //         <p>
  //           <span className="product-details">InStock :</span>{items.quantityAvailable}
  //         </p>
  //       </div>
  //     </div>
  //   </div>
  // )
}
