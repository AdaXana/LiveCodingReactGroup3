import { Card } from "../atomic/card/Card";
import styles from "./carousel.module.css";

const Carousel = () =>{

    return
    (
        <>
        <div className={styles.Carousel}>
            <Card image=""  name="Ingrid" category="Fundador"  rrss1="Faceboock" rrss2="Twit" rrss3="Instagram"/>
            <Card image=""  name="Jennifer" category="Fundador"  rrss1="Faceboock" rrss2="Twit" rrss3="Instagram"/>
            <Card image=""  name="Lorena" category="Fundador"  rrss1="Faceboock" rrss2="Twit" rrss3="Instagram"/>
            <Card image=""  name="Lupe" category="Fundador"  rrss1="Faceboock" rrss2="Twit" rrss3="Instagram"/>
        </div>
        </>
    )
}

export default Carousel