import CreateCategory from "../components/CreateCategory";
import CreateCategoryAttributes from "../components/CreateCategoryAttributes";
import Category from "../components/Category";
import { useSelector, useDispatch } from "react-redux";
import ErrorNotification from "../../../../components/ErrorNotification"
import SuccessNotification from "../../../../components/SuccessNotification";
import { setCategoryDeletionSuccessToFalse } from "../../../../features/productSlice";
import { setCategoryDeletionErrorToFalse } from "../../../../features/productSlice";
import { setCategoryCreationNotificationToFalse } from "../../../../features/productSlice";
function Categories() {
    const categories = useSelector((state) => state.products.categories)
    const categoryDeletionError = useSelector((state) => state.products.categoryDeletionError)
    const categoryDeletionSuccess = useSelector((state) => state.products.categoryDeletionSuccess)
    const categoryCreationSuccess = useSelector((state) => state.products.categoryCreationNotification)
    console.log(categoryCreationSuccess)
    console.log(categoryDeletionError)
    console.log(categories)
    return (
        <>
        <h1 className="h1">Категории</h1>
        <div className="grid-row-4">
            {
                categories.map((category) => (
                    <Category id={category.category_id} image={category.imagename} name={category.name}/>
                ))
            }
            {
                categoryDeletionError && (
                    <ErrorNotification message="Невозможно удалить категорию! Проверьте есть ли привязанные к ней товары" state={setCategoryDeletionErrorToFalse} />
                )
            }
            {
                categoryDeletionSuccess && (
                    <SuccessNotification message="Категория удалена успешно" state={setCategoryDeletionSuccessToFalse} />
                )
            }
            {
                categoryCreationSuccess && (
                    <SuccessNotification message="Категория создана успешно" state={setCategoryCreationNotificationToFalse} />
                )
            }
        </div>
        <div className="d-flex w-100 justify-content-center my-4">
            <button className="btn all-categories-btn">Показать все категории</button>
        </div>
        <CreateCategory />
        <CreateCategoryAttributes />

        </>
    )
}
export default Categories;