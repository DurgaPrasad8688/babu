let Navbar=()=>{
    return <>
     <div  className="pos">
      <div id="header">
      <div id="KMD">
        <img src="	https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="" />
        <p>Menu</p>
        <p>Deals</p>
      </div>

      <div id="dj">
          <div id="suit">
            <img id="man" src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" alt="" />
            <span>Sign In</span>
          </div>
          <button id="but-buck">
            <div id="kfcbucket">
            <img  width={"50px"} height={"50px"} src="https://images.ctfassets.net/wtodlh47qxpt/6qtBVFuno7pdwOQ9RIvYm9/d13e9b7242980972cf49beddde2cc295/bucket_cart_icon.svg" alt="" />
            <span id="zero">0</span>
          </div>
          </button>
      </div>  
    </div>



    
    <div className="adressbar">
      <div id="adress-flex">
        <img src="	https://online.kfc.co.in/static/media/GoogleMapLocation.c86d640b.svg" alt="" />
        <p className="pcol">Delivery at: H957/27, K P H B Phase 3, Kukatpally, Hyderabad, Telangana, 500072, India
        </p>
        <img src="	https://online.kfc.co.in/static/media/clock.264bac4c.svg" alt="" />
        <p className="pcol">ASPA</p>
        <button className="pcol" id="but-back">change</button>
      </div>
    </div>
    </div>
    </>
}
export default Navbar;