"use client"
import styles from "./Home.module.css";
import Image from "next/image";
import { useState } from "react";
import entryRidges from "../../public/entry_ridges.png";
import hinges from "../../public/hinges.png";
import horizontalLogoLockup from "../../public/horizontal_logo_lockup.png";
import nestingBoxBlack from "../../public/nesting_box_black.png";
import nestingBoxGreen from "../../public/nesting_box_green.png";
import ventilationHole from "../../public/ventilation_hole.png";
import verticalLogoLockup from "../../public/vertical_logo_lockup.png";

function HeroImage({ rotate }) {
    return (
        <Image src={nestingBoxGreen} width={4284} height={5712} alt="A photo of the Polynest hexagon assembly with a medium entry hole." style={{
            transform: "rotate(" + rotate + "deg)"
        }} className={styles.heroImage} />
    );
}

function Box({ children }) {
    return (
        <div className={styles.box}>{children}</div>
    );
}

function TooltipButton({ x, y, label, children, size=7 }) {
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
                display: visible ? "block" : "none",
                transitionDuration: "0.3s"
            }}>
                <span><b>{label}</b></span>
                <p>{children}</p>
            </div>
            <svg width={(size * 2) + 1} height={(size * 2) + 1} style={{
                float: "left",
                transform: visible ? "scale(1.1)" : null,
                transitionDuration: "0.3s"
            }} onMouseEnter={() => updateVisible(true)}>
                <circle cx={size + 0.5} cy={size + 0.5} r={size} stroke="black" strokeWidth="1px" fill="#ccffc8"></circle>
            </svg>
        </div>
    );
}

export default function Home() {
    return (
        <>
            <div className={styles.header}>
                <Image src={horizontalLogoLockup} width={1024} height={768} alt="The horizontal Polynest logo." style={{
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
                    <Image src={hinges} width={1612} height={1650} alt="A real-life photo of our hinges, with an arrow pointing the direction one part could be pushed to snap them together." style={{
                        width: "30vw",
                        height: "calc((1650px / 1612px) * 30vw"
                    }} />
                </div>
            </section>

            <section className={`${styles.twoColumnSection} ${styles.s3} ${styles.secRevOrder}`}>
                <div style={{
                    textAlign: "right"
                }} className={styles.ts3}>
                    <h4>BIRD-FRIENDLY</h4>
                    <h1>Ventilation Holes.</h1>
                    <p>Ventilation holes help prevent overheating.</p>
                </div>
                <div className={styles.is3}>
                    <Image src={ventilationHole} width={1894} height={1568} alt="A real-life photo of the ventilation hole on one of our walls, with an annotation indicating that it is 5/8 in in diameter." style={{
                        width: "30vw",
                        height: "calc((1568px / 1894px) * 30vw"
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
                    <Image src={entryRidges} width={924} height={784} alt="A real-life photo emphasizing the ridges on the entry wall segment of our birdhouse." style={{
                        width: "30vw",
                        height: "calc((784px / 924px) * 30vw"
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
                    border: "1px dashed white",
                    marginLeft: "auto",
                    marginRight: "auto"
                }}>
                    <Image src={nestingBoxBlack} width={4284} height={5712} alt="A photo of the Polynest hexagon assembly with a medium entry hole." style={{
                        width: "70vw",
                        height: "calc((5712px / 4284px) * 70vw)"
                    }} />
                    <TooltipButton x="50%" y="77%" label="Outer Roof" size={10}>Used as a pretty stereotypical roof.</TooltipButton>
                    <TooltipButton x="33.8%" y="63.8%" label="Ventilation Hole">Helps prevent overheating.</TooltipButton>
                    <TooltipButton x="70%" y="63%" label="Inner Roof" size={10}>Helps hold the birdhouse together. You can also store a camera in the "attic."</TooltipButton>
                    <TooltipButton x="22%" y="59%" label="Hinge">For easy assembly.</TooltipButton>
                    <TooltipButton x="54.5%" y="55.5%" label="Entry Hole">Medium-sized (1.5 in) in this case.</TooltipButton>
                    <TooltipButton x="55%" y="46%" label="Entry Ridges">So a bird can land without using a traditional perch.</TooltipButton>
                    <TooltipButton x="33%" y="46%" label="Regular Wall" size={10}>So a bird can land without using a traditional perch.</TooltipButton>
                    <TooltipButton x="54.5%" y="35%" label="Entry Wall" size={10}>The wall that includes the entry hole and ridges on both sides.</TooltipButton>
                </div> 
            </section>

            <section style={{
                marginBottom: 0,
                marginTop: "100px"
            }}>
                <h1 style={{
                    color: "#006040"
                }}>The Original Configurable Birdhouse.</h1>
                <Image src={verticalLogoLockup} width={1024} height={768} alt="The vertical Polynest logo." style={{
                    width: "80vw",
                    height: "calc((768px / 1024px) * 80vw)"
                }} />
            </section>
        </>
    );
}
