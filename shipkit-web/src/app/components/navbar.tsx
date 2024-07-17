export default function NavBar() {
    return (
        <div className="navbar bg-grey fixed flex">
            <div className="avatar">
            <div className="w-16 rounded-full">
                <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
            </div>
            </div>
            <ul className="menu menu-vertical lg:menu-horizontal bg-base-200 rounded-box">
            <li><a className="text-white">Home</a></li>
            <li><a className="text-white">Pricing</a></li>
            <li><a className="text-white">Contact</a></li>
            </ul>
        </div>
    );
}