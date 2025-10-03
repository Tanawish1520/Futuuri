function Header({email, password, children}){
    

    return(
        <>
        {children}
        <h1>{email}</h1>;
        <h1>{password}</h1>;
        <h1>This is a header component</h1>
        </>
    )
}
export {Header};