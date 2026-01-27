import { useNavigate } from "react-router-dom";
function About() {
    const navigate = useNavigate()
    return (
        <>
        <h1 className="mb-2rem">О компании</h1>
        <div className="about-block mb-2rem border-bottom-white">
            <div className="w-50">
                <div className="advantages-block">
                <h2>Почему мы?</h2>
                <p>Мебельный магазин SofiaDoors предлагает уникальную концепцию, которая выделяет нас среди конкурентов. С момента своего открытия в 2020 году мы стремимся предлагать брендовую и высококачественную мебель по доступным ценам, сохраняя при этом нашу миссию по внесению вклада в развитие сообщества и неуклонно придерживаясь принципов экологической устойчивости</p>
                </div>
            </div>
            <div className="our-works-images w-50">
                <div className="main-image">
                    <img src="/images/krupnym-planom-na-elegantnoe-ukrasenie-doma.jpg" />
                </div>
                <div className="image-decor image-decor-1">
                    <img src="/images/volnovye-obrazovania-iz-pescanika-v-arizone-ssa.jpg" />
                </div>
                <div className="image-decor image-decor-2">
                    <img src="/images/Frame 11431.png" />
                </div>
                <div className="image-decor image-decor-3">
                <img src="/public/images/Frame 9157.png" />
                </div>
            </div>
        </div>
        <div className="about-block mb-2rem border-bottom-white">
            <div className="w-50">
                <img src="/images/tfs-toronto-why-us_1160x.jpg" />
            </div>
            <div className="w-50 d-flex flex-column align-items-center">
                <div className="advantages-block">
                    <p>Мы уверены, что у нас вы сможете всегда найти что-то новое по отличным ценам. Также вы становитесь участником в нашем пути к экологическому сознанию и поддержке сообщества!</p>
                    <p>Всегда рады вам в нашем магазине, либо можете с нами связаться онлайн</p>
                    <button type="button" className="btn navigate-to-main-btn" onClick={() => navigate("/")}>Посмотреть товары</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default About;