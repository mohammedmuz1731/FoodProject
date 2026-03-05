function Product(props){
    let Car={
    Name:"BMW",
    Model:"X5",
    Year:2020

  }
    return (
        <div>
            <h1>{props.name}</h1>
            <h2>{props.model}</h2>
            <h3>{props.year}</h3>
        </div>
    )   
}
export default Product;