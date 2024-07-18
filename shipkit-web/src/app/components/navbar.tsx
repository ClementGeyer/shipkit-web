export default function NavBar() {
    return (
        <div className="navbar bg-lightgrey fixed flex justify-center z-40">
            <ul className="menu menu-vertical lg:menu-horizontal bg-base-200 rounded-box">
                <li><a className="text-white" href="/">Home</a></li>
                <li><a className="text-white" href="/pricing">Pricing</a></li>
                <li><a className="text-white" href="/contact">Contact</a></li>
            </ul>
        </div>
    );
}