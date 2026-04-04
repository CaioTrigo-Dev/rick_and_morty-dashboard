
export default function NavBar(){
    return(
        <nav className="flex items-center relative bg-green-500 h-25 shadow-md ">
            <img 
            src="../../public/assets/images-removebg-preview.png" 
            className="absolute left-4 w-20 h-20 " 
            alt="logo"/>
            <ul className="flex justify-center w-full space-x-4 gap-10 font-semibold ">
                <a href="/">Home</a>
                <a href="/favoritos">Favorite</a>
                <a href="/human">Human</a>
                <a href="alien">Alien</a>
            </ul>
        </nav>
    )
}