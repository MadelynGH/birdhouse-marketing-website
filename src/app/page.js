import styles from "./page.module.css";
import Image from "next/image";

function HeroImage({ rotate }) {
    return (
        <Image src="/nesting_box_green.png" width={4284} height={5712} alt="A photo of the Polynest hexagon assembly with a medium entry hole." style={{
            transform: "rotate(" + rotate + "deg)"
        }} className={styles.heroImage} />
    );
}

function Box({ children }) {
    return (
        <div className={styles.box}>{children}</div>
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
                </div>
                <div className={styles.heroColumn} style={{
                    paddingRight: "100px"
                }}>
                    <h1 className={styles.heroText}>The Original <span style={{
                        color: "white"
                    }}>Configurable </span>Birdhouse.</h1>
                </div>
            </section>

            <section style={{
                height: "fit-content"
            }}>
                <h1 style={{
                    color: "#00000095"
                }}>Twelve Configurations. <span style={{
                    color: "black"
                }}>One Kit.</span></h1>
                <div className={`${styles.boxContainer} ${styles.bs1}`}>
                    <Box>
                        <h1>4</h1>
                        <p>possible shapes, to create different volumes.</p>
                        <sub>(More walls = more volume.)</sub>
                    </Box>
                    <Box>
                        <h1>3</h1>
                        <p>available hole sizes.</p>
                        <sub>Large = 2 in</sub>
                        <sub>Medium = 1.5 in</sub>
                        <sub>Small = 1 in</sub>
                    </Box>
                </div>
                <h3>... so that you can cater to the specific needs of the bird species you want to attract.</h3>
            </section>

            <section className={styles.twoColumnSection} style={{
                backgroundColor: "#ccffc8"
            }}>
                <div style={{
                    textAlign: "left"
                }} className={styles.ts2}>
                    <h4>EASY ASSEMBLY</h4>
                    <h1>Snap-Fit Hinges.</h1>
                </div>
                <div className={styles.is2}>
                    <Image src="/hinges.png" width={1612} height={1650} alt="A real-life photo of our hinges, with an arrow pointing the direction one part could be pushed to snap them together." style={{
                        height: "50vh",
                        width: "calc((1612px / 1650px) * 50vh)",
                        borderRadius: "20px"
                    }} />
                </div>
            </section>

            <section className={styles.twoColumnSection}>
                <div className={styles.is3}>
                    <Image src="/ventillation_hole.png" width={1894} height={1568} alt="A real-life photo of the ventillation hole on one of our walls, with an annotation indicating that it is 5/8 in in diameter." style={{
                        height: "50vh",
                        width: "calc((1894px / 1568px) * 50vh)",
                        borderRadius: "20px"
                    }} />
                </div>
                <div style={{
                    textAlign: "left"
                }} className={styles.ts3}>
                    <h4>BIRD-FRIENDLY</h4>
                    <h1>Ventillation Holes.</h1>
                </div>
            </section>
        </>
    );
}