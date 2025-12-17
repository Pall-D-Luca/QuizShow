

export default function Kategorien({category, setCategory}) {

    return (
        <div id="kategorien">
            {Object.entries(category).map(([name, checked]) => (
                <label key={name} className="auswahlKategorielabel">{name}
                    <div>
                        <input
                            className="auswahlKategorie"
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                                setCategory({...category, [name]: !checked})
                            }
                        />
                    </div>
                </label>
            ))}
        </div>
    )
}