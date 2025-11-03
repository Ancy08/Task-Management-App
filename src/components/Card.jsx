function Card(props){

    return(
       <div style={{background:props.bgcolor}} className="px-8 py-7 border items-center border-black rounded-md">
        <h1 className="font-medium text-2xl">{props.title}</h1>
        <p className="text-2xl">{props.subtitle}</p>
       </div>
    )
}
export default Card