import styles from "./card.module.css";

export const Card=({image,name,category,rrss1, rrss2, rrss3})=>{
    
    return(
        <div className={styles.card}>
            <img src={image} alt={name} className={styles.profile}/>
            <p className={styles.name}>{name}</p>
            <p className={styles.category}>{category}</p>
            <div className={styles.rrss}>{rrss1} {rrss2} {rrss3}</div>
        </div>

    )
} 