import "./Header.css"

export default function Header(props)//can either write the export statement here or at the and of component 
{
    return(
        <>   
        
        <h1>{props.title}</h1>
        <nav className="nav">
            <a href="#">Home</a>
            <a href="#">Contact us</a>
            <a href="#">Next Webpage</a>
        </nav>
        </>

    )
}