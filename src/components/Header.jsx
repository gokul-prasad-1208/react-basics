function Header(props) {
    return (
        <div className="text-left">
            <h1 className="text-3xl">
                Hello {props.username}!
            </h1>
            <p>I Help you Manage Your activitites :)</p></div>
    )

}
export default Header