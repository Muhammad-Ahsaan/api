import React from 'react'
function Home() {
    return (
        <div>
            <div className='add-to-cart'>
            <img src="/cart.png " />

            </div>
            <h1>Home Component</h1>
            <div classname="cart-wrapper">
                <div className="img-wrapper item">
                    <img src={process.env.PUBLIC_URL + "/pic.jpg"} width="100" />
                    

                </div>
            </div>
            <div className="text-wrapper item">
                <span>
                    I-Phone
                </span>
                <span>
                    Price:1000.00$
                </span>
                <div className="btn-wrapper item">
                    <button>Add To Cart</button>

                </div>

            </div>
        </div>
    )
}
export default Home;