import React from "react";
import {BsInfoCircleFill} from "react-icons/bs";
import PageHeaderContent from "../../components/pageHeaderContent";
import { Animate } from "react-simple-animate";
import './styles.scss';
import { DiApple, DiAndroid} from "react-icons/di";
import {FaDev, FaDatabase} from 'react-icons/fa';

const personalDetails = [
    {
        label: "Name",
        value: "Prachi Patil",
    },
    {
        label: "Age",
        value: "22",
    },
    {
        label: "Address",
        value: "Kolhapur, Gandhinagar-Chinchwad",
    },
    {
        label: "Email",
        value: "prachipatil5250@gmail.com",
    },
    {
        label: "Contact No",
        value: "+91 9850667750",
    },
];


const jobSummary = "Hi, I’m Prachi Shital Patil.I have completed my Bachelor of Computer Applications (BCA) from Vivekananda College, Kolhapur.Currently, I am pursuing MCA (Sandwich) from D. Y. Patil Technical University, Talsande.I am passionate about becoming a Full Stack Developer and enjoy building real-world projects using modern technologies like React and Node.js.I am always eager to learn, explore advanced tools, and create scalable web applications.";

const About=()=>{
    return(
       <section id="about" className="about">
        <PageHeaderContent
        headerText = "About Me"
        icon={<BsInfoCircleFill size={40} />}
        />

         <div className="about__content">
        <div className="about__content__personalWrapper">
             <Animate
                    play
                    duration={1.5}
                    delay={1}
                    start={{
                        transform :'translateX(-900px)',
                    }}
        
                    end={{
                        transform :'translatex(0px)',
                    }}
                >
            <h3>Full Stack Web Developer</h3>
            <p>{jobSummary}</p>
         </Animate>

         <Animate
                    play
                    duration={1.5}
                    delay={1}
                    start={{
                        transform :'translateX(500px)',
                    }}
        
                    end={{
                        transform :'translatex(0px)',
                    }}
                >
         <h3 className="personalInformationHeaderText">Personal Information</h3>
         <ul>
            {
                personalDetails.map((item,i)=>(
                    <li key={i}>
                        <span className="title">{item.label}</span>
                        <span className="value">{item.value}</span>

                    </li>
                ))
            }
         </ul>
         </Animate>
        </div>
        <div className="about__content__serviceWrapper">
            <Animate
                    play
                    duration={1.5}
                    delay={1}
                    start={{
                        transform :'translateX(600px)',
                    }}
        
                    end={{
                        transform :'translatex(0px)',
                    }}
                >
            <div className="about__content__serviceWrapper__innerContent">
                <div>
                <FaDev size={60} color="var( --yellow-theme-main-color)"/>
            </div>
            <div>
                <DiAndroid size={60} color="var( --yellow-theme-main-color)"/>
            </div>
            <div>
                <FaDatabase size={60} color="var( --yellow-theme-main-color)"/>
            </div>
            <div>
                <DiApple size={60} color="var( --yellow-theme-main-color)"/>
            </div>
            </div>
        </Animate>
        </div>        
        </div>
       </section>
    );
};

export default About;