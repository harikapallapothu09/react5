


function Card({item}){

    return (
        <>
        <div className="card" >
                <li><strong>Title: </strong>{item.title}</li>
                <img src={item.images[0]} alt={item.title}/>
                <li><strong>Description: </strong>{item.description}</li>
                <li><strong>Price: </strong>Rs.{item.price}/-</li>
            </div>
        </>
    )
}

export default Card;