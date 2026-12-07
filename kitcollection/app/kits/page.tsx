export default function Kits() {
    return(
        <div className="flex flex-1 bg-black">
            <main className="flex flex-1 bg-black">
                <KitCard image_link="https://cloudfront-eu-central-1.images.arcpublishing.com/leparisien/XP6N4OH5VVGMNEWUBVIYROBM3Y.jpg" title="PSG Home 2025 - Ousmane Dembélé"></KitCard>
                <KitCard image_link="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROlFS_8SenYdCPd6KtxOdsvfvQBOkX1NTj51LgJazu2A&s=10" title="Argentina Home 2026 - Lionel Messi"></KitCard>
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