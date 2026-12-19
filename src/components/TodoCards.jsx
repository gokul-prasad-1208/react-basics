function Cards(props) {
    return (
            <div style={{ backgroundColor: props.bgColor }} className='flex-grow p-3 rounded-md text-center'><h1>{props.title}</h1><p className='font-medium'>{props.description}</p></div>
    )
}
export default Cards