import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadFullProductInformation } from "../../features/productSlice";
import { loadProductCovering } from "../../features/productSlice";
import OrderModal from "../../components/OrderModal";
import { openOrderModal } from "../../features/uiSlice";
import Main from "../../components/Main";
function CatalogProduct() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const [loaded, setLoaded ] = useState(false)
    const [coveringLoaded, setCoveringLoaded ] = useState(false)
    const [ count, setCount ] = useState(1)
    const [selectedColor, setSelectedColor] = useState(null)
    const mainProductData = useSelector((state) => state.products.mainProductData)
    const characteristics = useSelector((state) => state.products.characteristics)
    const productCoverings = useSelector((state) => state.products.productCoverings)
    const isOpenOrderModal = useSelector((state) => state.ui.isOpenOrderModal)

    console.log(isOpenOrderModal)
    console.log(productCoverings)
    console.log(characteristics)
    let filteredCoverings = []

    useEffect(() => {
       dispatch(loadFullProductInformation(id)).then(() => setLoaded(true))
    }, [] )
    useEffect(() => {
        dispatch(loadProductCovering(id)).then(() => setCoveringLoaded(true))
    }, [])
    useEffect(() => {
        if(isOpenOrderModal) {
            document.body.classList.add('no-scroll')
        } else {
            document.body.classList.remove('no-scroll')
        }
    }, [isOpenOrderModal])
    console.log(characteristics)
    console.log(mainProductData)
    if(coveringLoaded) {
        filteredCoverings = productCoverings.reduce((acc, curr) => {
            const key = curr.covering;
            if(!acc[key]) {
                acc[key] = []    ///!!!
            }
            acc[key].push(curr)
            return acc;
        }, {})
    }
    console.log(filteredCoverings)
    let filteredCoveringsArray = []
    filteredCoveringsArray.push(filteredCoverings)
    console.log(filteredCoveringsArray)
    let groupedCharacteristics = []
    if(loaded) {
        groupedCharacteristics = characteristics.reduce((acc, curr) => {
            const key = curr.attribute_name;
            if(!acc[key]) {
                acc[key] = []
            }
            acc[key].push(curr)
            return acc;
        }, {})
    }
    let groupedCharacteristicsArray = []
    groupedCharacteristicsArray.push(groupedCharacteristics)
    console.log(groupedCharacteristicsArray)
    const handleIncrement = () => {
        setCount(prev => prev + 1)
    }
    const handleDecrement = () => {
        setCount(prev => prev > 1 ? prev - 1 : prev)
    }
    const selectColor = (colorName) => {
         setSelectedColor(colorName)
         console.log(selectedColor)
    }
    //order
    const handleOpenOrderModal = () => {
        dispatch(openOrderModal())

    }
    
    return (
        <>
        <div className="d-flex">
            <div className="w-40">
                <div className="product-image-wrapper">
                    {
                        loaded && (
                            <img src={`http://localhost:3000/uploads/${mainProductData[0].imagename}`} />
                        )
                    }
                </div>
            </div>
            <div className="product-info">
                {
                    loaded && (
                        <>
                        <h1 className="h1">{mainProductData[0].name}<span className="product-sku">#{mainProductData[0].sku}</span></h1>
    
                        </>
                    )
                }
                {
                      coveringLoaded && (
                        
                      filteredCoveringsArray.map((covering) => (
                        <>
                         {
                            Object.keys(covering).map((coveringName) => (
                                <>
                                <h5>{coveringName}</h5>
                                <div className="d-flex gap-1">
                                    {
                                        covering[coveringName].map((item) => (
                                            <div className={selectedColor == item.colorName ? "color-example selected-color": "color-example"} onClick={() => selectColor(item.colorName)}>
                                                <img src={`http://localhost:3000/uploads/${item.color_filename}`} />
                                            </div>
                                        ))
                                    }
                                </div>
                                </>
                            ))
                         }
                        
                        </>
                      ))
                        
                    )
                }
               
                {
                    loaded && (
                        <div className="d-flex align-items-center gap-2 my-3 py-3">
                            <h2>{mainProductData[0].price}Р</h2>
                            <div className="counter">
                                <span className="decrement" onClick={handleDecrement}>-</span>
                                <span>{count}</span>
                                <span className="increment" onClick={handleIncrement}>+</span>
                            </div>
                            <button className="btn order-product-btn" onClick={handleOpenOrderModal}>купить</button>
                        </div>
                    )
                }
                {
                    loaded && (
                        <>
                          <h5 className="mt-4">Описание</h5>
                          <p>{mainProductData[0].description}</p>
                        </>
                    )
                }
                {
                    loaded && (
                        <>
                        <h5 className="mt-4">Характеристики</h5>
                        {
                            characteristics && (
                                groupedCharacteristicsArray.map((characteristic) => (
                                    <>
                                    {
                                        Object.keys(characteristic).map((characteristicName) => (
                                            <>
                                             <div className="characteristics-block">
                                                <div className="characteristic-name">{characteristicName}</div>
                                                <div className="characteristic-value">
                                                
                                                    {
                                                        characteristic[characteristicName].map((item, index) => {
                                                            if(index < characteristic[characteristicName].length-1) {
                                                            return<span className="value">{item.value}, <wbr></wbr></span>
                                                            } else {
                                                                return <span>{item.value}</span>
                                                            }
                                                        })
                                                    }
                                                
                                               </div>
                                             </div>
                                            </>
                                        ) )
                                     }
                                    </>
                        
                                ))
                            )
                        }
                        </>
                    )
                }
            
                
            </div>
        </div>
        {
            isOpenOrderModal && (
                <OrderModal productId={mainProductData[0].product_id} imagename={mainProductData[0].imagename} price={mainProductData[0].price} title={mainProductData[0].name} quantity={count} />
            )
        }
        </>
    )
}

export default CatalogProduct;