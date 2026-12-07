import Link from "next/link"
export default function Header() {
    return(
        <div className="navbar bg-teal-900 shadow-sm">
            <div className="navbar-start">
                    <Link href="/" className="text-xl btn btn-ghost">
                        Kit collection
                    </Link>
            </div>
            <div className="navbar-center">
                <ul className="menu menu-horizontal px-1">
                    <li>
                        <Link className="btn" href="/kits">
                            <h1>Kits</h1>
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    )
}