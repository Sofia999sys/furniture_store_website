function StatisticsCard({title, amount, unit}) {
    return (
        <div className="statistics-card">
            <h3>{title}</h3>
            <div className="d-flex flex-row align-items-center w-100 gap-2">
                <div className="amount">{amount}</div>
                <div>{unit}</div>
            </div>
            <p></p>
        </div>
    )
}

export default StatisticsCard;