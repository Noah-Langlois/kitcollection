import Link from "next/link"
export default function Header() {
    return(
        <div className="items-center bg-sky-950 columns-2 flex">
            <div className="font-sans p-6 w-1/3">
                <h1 className="text-3xl font-semibold w-fit">
                    <Link href="/">
                        Noah's kit collection
                    </Link>
                </h1>
            </div>
            <Link className="items-center p-4 text-xl font-semibold bg-sky-900 w-fit h-fit hover:bg-sky-700 rounded-lg" href="/kits">
                <div className="">
                    <h1>Kits</h1>
                </div>
            </Link>
        </div>
    )
}