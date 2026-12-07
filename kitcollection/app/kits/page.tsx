import { kits } from "./kit_list";
import { kitType } from "./kit_list";

export default function Kits() {
    return(
        <div className="flex flex-1 bg-black">
            <main className="flex flex-1 flex-wrap bg-black justify-center">
                {kits.map((item, index) => (
                    <KitCard kit={item} key={index}></KitCard>
                ))}
            </main>
        </div>
    )
}

export interface KitCardProps {
    kit : kitType
}

function KitCard({ kit } : KitCardProps) {
    return(
        <div className="card w-fit max-w-md h-fit bg-teal-900 m-6">
            <figure>
                <img src={kit.image_link} alt={kit.title}/>
            </figure>
            <div className="card-body flex-row flex-wrap text-xl font-semibold">
                <ClubBadge name={kit.club}></ClubBadge>
                <CountryBadge name={kit.country}></CountryBadge>
                <TypeBadge name={kit.type}></TypeBadge>
                <YearBadge name={kit.year.toString()}></YearBadge>
                <PlayerBadge name={kit.player}></PlayerBadge>
            </div>
        </div>
    );
}

interface BadgeProps {
    name : string | undefined
}

function ClubBadge({name} : BadgeProps) {
    if (name != undefined) {
        return (
            <div className="badge badge-secondary">{name}</div>
        )
    }
    return null
}

function CountryBadge({name} : BadgeProps) {
    if (name != undefined) {
        return (
            <div className="badge badge-primary">{name}</div>
        )
    }
    return null
}

function YearBadge({name} : BadgeProps) {
    if (name != undefined) {
        return (
            <div className="badge badge-accent">{name}</div>
        )
    }
    return null
}

function TypeBadge({name} : BadgeProps) {
    if (name != undefined) {
        return (
            <div className="badge badge-neutral">{name}</div>
        )
    }
    return null
}

function PlayerBadge({name} : BadgeProps) {
    if (name != undefined) {
        return (
            <div className="badge badge-info">{name}</div>
        )
    }
    return null
}
