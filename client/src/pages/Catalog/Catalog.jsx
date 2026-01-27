import { useSelector} from "react-redux"
import CategoryOverview from "./CategoryOverview";
function Catalog() {
    const categories = useSelector((state) => state.products.categories)
    return (
        <>
        <h1 className="my-4">Каталог</h1>
        <div className="grid-row">
        {
            categories.map((category, index) => {
                let className;
                if(index < 3) {
                    className = "category-card span-2"
                } else if (index < 5) {
                    className = "category-card span-3"
                } else if (index >= 5) {
                    className = "category-card span-2"
                }
                return (
                <CategoryOverview category_id={category.category_id} image={category.imagename} name={category.name} className={className}/>
                )
            })
        }
        </div>
        </>
    )
}

export default Catalog;