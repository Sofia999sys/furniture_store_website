import { useNavigate } from "react-router-dom"
function CategoryOverview({category_id, image, name, className}) {
    console.log(category_id)
    const navigate = useNavigate()
    const handleOpenCatalog = () => {
         navigate(`/catalog/category/${category_id}`)
    }
    return (
        <div className={className} onClick={() => handleOpenCatalog()}>
            <img src={`http://localhost:3000/uploads/${image}`} />
            <div className="category-name">{name}</div>
        </div>
    )
}

export default CategoryOverview