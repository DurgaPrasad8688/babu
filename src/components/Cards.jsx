const Cards=({src,title,pp,link,offer})=>{
    return <>
    <div> 
        <img width={"250px"} height={"187px"} src={src} alt={title} />
        <h4>{title}</h4>
        <p>{pp}</p>
        <a href="">{link}</a>
        <button>{offer}</button>
    </div>
    </>
}
export default Cards