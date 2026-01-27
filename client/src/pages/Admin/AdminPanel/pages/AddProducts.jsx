import AddProductForm from "../components/AddProductForm";
import AddProductCharacteristics from "../components/AddProductCharacteristicsForm";
import AddProductColors from "../components/AddProductColors";
import { useSelector } from "react-redux";
import SuccessNotification from "../../../../components/SuccessNotification";
import ErrorNotification from "../../../../components/ErrorNotification";
import { setProductCreationToFalse } from "../../../../features/productSlice";
import { setProductCreationErrorToFalse } from "../../../../features/productSlice";
function AddProducts() {
    const categories = useSelector((state) => state.products.categories)
    const productCreationSuccess = useSelector((state) => state.products.productCreationSuccess)
    const productCreationError = useSelector((state) => state.products.productCreationError)
    if(!categories.length) {
        return (
            <>
            <h1>Нет категорий</h1>
            <p>Невозможно создать товар. Сначала создайте категорию</p>
            </>
        )
    } else {
    return (
        <>
        <h1 className="h1">Добавить новый товар</h1>
        <AddProductForm />
        <AddProductColors />
        <AddProductCharacteristics />
        {
            productCreationSuccess && (
                <SuccessNotification message="Товар создан успешно" state={setProductCreationToFalse} />
            )
        }
        {
            productCreationError && (
                <ErrorNotification message="Произошла ошибка. Проверьте все ли поля заполнены" state={setProductCreationErrorToFalse} />
            )
        }
        </>
    )
    }
}
export default AddProducts;