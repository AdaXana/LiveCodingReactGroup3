import styles from "contact.module.css";
const Contact = () =>{

    return(
        <section>
            <div>
                <div className={styles.data}>
                    <h2><img src="" />LLÁMANOS</h2>
                    <p>+123 456 7890</p>
                    <p>+123 456 7890</p>
                </div>
                <div>
                    <h2><img src="" />UBICACIÓN</h2>
                    <adress>121 Rock Street, 21 Avenue, NuevaYork</adress>
                    <p>NY 9210-00</p>
                </div>
                <div>
                    <h2><img src="" />CORREO ELECTRÓNICO</h2>
                    <a ref="">121 email@email.com </a>
                </div>

            </div>
                <h1>¿Tienes alguna pregunta?</h1>
                <p>Nuestra diección de correo....</p>
                <form>
                    <input placeholder="Enter your name"></input>
                    <input placeholder="enter a valid email adress"></input>
                    <button>ENVIAR</button>
                </form>

            <div>

            </div>
        </section>
    )
}
export default Contact