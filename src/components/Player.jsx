import { useState } from "react"
export default function Player(props) {
    const [isEditing, setIsEditing] = useState(false);
    const [PlayerName, setPlayerName] = useState(props.name);
    function handleEditClick() {
        setIsEditing(editing => !editing)
    }

    return (
        isEditing ?
            <li>
                <span className="player">
                    <input type="text" value={PlayerName} onChange={e => setPlayerName(e.target.value)} required />
                </span>
                <button onClick={handleEditClick}>
                    save
                </button>
            </li >
            :
            <li className={props.isActive ? 'active' : undefined}>
                <span className="player">
                    <span className="player-name">{PlayerName}</span>
                    <span className="player-symbol">{props.symbol}</span>
                </span>
                <button onClick={handleEditClick}>
                    Edit
                </button>
            </li >

    )
}