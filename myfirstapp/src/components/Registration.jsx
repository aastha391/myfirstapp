import "./Registration.css"
export default function Registration()
{
    return(
        <>
        <form action="onSubmit" className="form">
            <label>
                Name:
            <input type="text" placeholder="Provide your name"/><br></br>
            </label>
            <label>
                Email:
                 <input type="email" placeholder="Provide your email"/><br></br>
            </label>
            <label>
                Number:
                   <input type="number" placeholder="Provide your number"/><br></br>
            </label>
        </form>
        
        </>
    )
}