import styles from "./page.module.css";
import Image from "next/image";

function HeroImage({ rotate }) {
    return (
        <Image src="/nesting_box_green.png" width={4284} height={5712} alt="A photo of the Polynest hexagon assembly with a medium entry hole." style={{
            transform: "rotate(" + rotate + "deg)"
        }} className={styles.heroImage} />
    );
}

export default function Page() {
    return (
        <>
            <div className={styles.header}>
                <Image src="/horizontal_logo_lockup.png" width={1024} height={768} alt="The Polynest logo." style={{
                    height: "120px",
                    width: "calc(120px*(1024px / 768px))"
                }} />
            </div>
            <section className={styles.heroSection}>
                <div className={styles.heroColumn} style={{
                    paddingLeft: "100px",
                    paddingBottom: "50px"
                }}>
                    <HeroImage />
                    <HeroImage rotate={10} />
                    <HeroImage rotate={20} />
                    <HeroImage rotate={30} />
                    <HeroImage rotate={40} />
                </div>
                <div className={styles.heroColumn} style={{
                    height: "100vh",
                    position: "sticky",
                    top: "0",
                    paddingRight: "100px"
                }}>
                    <h1 className={styles.heroText}>The Original <span style={{
                        color: "white"
                    }}>Adjustable </span>Birdhouse.</h1>
                </div>
            </section>

            <section style={{
                height: "100vh"
            }}>
                <h1 style={{
                    color: "#00000095"
                }}>Twelve Configurations. <span style={{
                    color: "black"
                }}>One Kit.</span></h1>
                <div style={{
                    display: "flex",
                    flexFlow: "row wrap",
                    width: "80vw",
                    marginLeft: "auto",
                    marginRight: "auto",
                    justifyContent: "center"
                }}>
                    <div className={styles.box}>
                        <h2>4</h2>
                        <p>possible shapes, to create different volumes.</p>
                        <sub>(More walls = more volume.)</sub>
                    </div>
                    <div className={styles.box}>
                        <h2>3</h2>
                        <p>available hole sizes.</p>
                        <sub>Large = 2 in</sub>
                        <sub>Medium = 1.5 in</sub>
                        <sub>Small = 1 in</sub>
                    </div>
                    <h3>... so that you can cater to the specific needs of the bird species you want to attract.</h3>
                </div>
            </section>

            <section>
                <h1 style={{
                    color: "#00000095"
                }}><span>Easy</span> Assembly.</h1>
            </section>
        </>
    );
}