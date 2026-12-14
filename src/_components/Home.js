"use client"
import styles from "./Home.module.css";
import Image from "next/image";
import { useState } from "react";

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

function TooltipButton({ x, y, label, children }) {
    const [visible, updateVisible] = useState(false);

    return (
        <div style={{
            position: "absolute",
            left: x,
            bottom: y,
        }} onMouseLeave={() => updateVisible(false)}>
            <div style={{
                marginLeft: "20px",
                fontSize: "0.7em",
                backgroundColor: "black",
                padding: "15px",
                borderRadius: "15px",
                border: "1px dashed white",
                borderBottomLeftRadius: "0",
                opacity: visible ? "100%" : 0,
                transitionDuration: "0.3s"
            }}>
                <span><b>{label}</b></span>
                <p>{children}</p>
            </div>
            <svg width="15" height="15" style={{
                float: "left",
                transform: visible ? "scale(1.1)" : null,
                transitionDuration: "0.3s"
            }} onMouseEnter={() => updateVisible(true)}>
                <circle cx="7.5" cy="7.5" r="7" stroke="black" strokeWidth="1px" fill="#ccffc8"></circle>
            </svg>
        </div>
    );
}

export default function Home() {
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
                <h3 style={{
                    color: "#00000095"
                }}>... so that you can cater to the <span style={{
                    color: "black"
                }}>specific needs</span> of the bird species you want to attract.</h3>
            </section>

            <section className={styles.twoColumnSection} style={{
                backgroundColor: "#ccffc8"
            }}>
                <div style={{
                    textAlign: "left"
                }} className={styles.ts2}>
                    <h4>EASY ASSEMBLY</h4>
                    <h1>Snap-Fit Hinges.</h1>
                    <p>Much easier to assemble than your typical birdhouse, don't you think?</p>
                </div>
                <div className={styles.is2}>
                    <Image src="/hinges.png" width={1612} height={1650} alt="A real-life photo of our hinges, with an arrow pointing the direction one part could be pushed to snap them together." style={{
                        height: "50vh",
                        width: "calc((1612px / 1650px) * 50vh)",
                    }} />
                </div>
            </section>

            <section className={`${styles.twoColumnSection} ${styles.s3} ${styles.secRevOrder}`}>
                <div style={{
                    textAlign: "right"
                }} className={styles.ts3}>
                    <h4>BIRD-FRIENDLY</h4>
                    <h1>Ventillation Holes.</h1>
                    <p>Ventillation holes help prevent overheating.</p>
                </div>
                <div className={styles.is3}>
                    <Image src="/ventillation_hole.png" width={1894} height={1568} alt="A real-life photo of the ventillation hole on one of our walls, with an annotation indicating that it is 5/8 in in diameter." style={{
                        height: "50vh",
                        width: "calc((1894px / 1568px) * 50vh)"
                    }} />
                </div>
            </section>

            <section className={`${styles.twoColumnSection} ${styles.s4}`} style={{
                backgroundColor: "#ccffc8"
            }}>
                <div style={{
                    textAlign: "left"
                }} className={styles.ts4}>
                    <h4>BIRD-FRIENDLY</h4>
                    <h1>No Perch, But Yes Landing.</h1>
                    <p>Perches can actually attract/allow predators and are not recommended. But since the birds still need to land, the Polynest has ridges under the entry hole.</p>
                </div>
                <div className={styles.is4}>
                    <Image src="/entry_ridges.png" width={924} height={784} alt="A real-life photo emphasizing the ridges on the entry wall segment of our birdhouse." style={{
                        height: "50vh",
                        width: "calc((924px / 784px) * 50vh)"
                    }} />
                </div>
            </section>

            <section style={{
                backgroundColor: "#000000",
                color: "white",
                padding: "40px",
                marginBottom: "0"
            }}>
                <h1>Take a Closer Look.</h1>
                <div style={{
                    position: "relative",
                    width: "fit-content",
                    height: "fit-content",
                    border: "1px solid white",
                    marginLeft: "auto",
                    marginRight: "auto"
                }}>
                    <Image src="/nesting_box_black.png" width={4284} height={5712} alt="A photo of the Polynest hexagon assembly with a medium entry hole." style={{
                        width: "40vw",
                        height: "calc((5712px / 4284px) * 40vw)"
                    }} />
                    <TooltipButton x="54.5%" y="55.5%" label="Entry Hole">Medium-sized (1.5 in) in this case.</TooltipButton>
                    <TooltipButton x="33.8%" y="63.8%" label="Ventillation Hole">Helps prevent overheating.</TooltipButton>
                </div> 
            </section>
        </>
    );
}

// 21.5vw, 29.5vw