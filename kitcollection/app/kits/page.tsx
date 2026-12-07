import { kits } from "./kit_list";

export default function Kits() {
    return(
        <div className="flex flex-1 bg-black">
            <main className="flex flex-1 flex-wrap bg-black justify-center">
                {kits.map((item, index) => (
                    <KitCard title={item.title} image_link={item.image_link} key={index}></KitCard>
                ))}
            </main>
        </div>
    )
}

interface KitCardProps {
    title : string;
    image_link : string;
}

function KitCard({ title , image_link } : KitCardProps) {
    return(
        <div className="card w-fit max-w-md h-fit bg-teal-900 m-6">
            <figure>
                <img src={image_link} alt={title} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
            </div>
        </div>
    );
}