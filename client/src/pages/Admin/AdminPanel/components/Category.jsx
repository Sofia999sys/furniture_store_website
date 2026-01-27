import { useState } from "react";
import CategoryDetails from "./CategoryDetails";
function Category({id, image, name}) {
    const [ selected, setSelected ] = useState(null)
    return (
        <>
        <div className="category-card col" onClick={() => setSelected({id, name, image})}>
            <div className="category-img">
                <img src={`http://localhost:3000/uploads/${image}`} />
            </div>
            <div className="category-title">{name}</div>
        </div>
        {
            selected &&  (
                <CategoryDetails selected={selected} setSelected={setSelected} />
            )
        }
        </>
        
    )
}

export default Category;