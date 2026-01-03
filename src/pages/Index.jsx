import React from 'react';
import '../pages/Index.css';
import img1 from '../Assets/sm33.jpeg';
import img_pro1 from '../Assets/pro1.png';
import img_pro2 from '../Assets/image.png';
import img_pro3 from '../Assets/pro2.png';
import img_pro4 from '../Assets/attend.jpeg';




function Index(){


    
    return(
        <div>
        

    <div className="portfolio-wrapper">

                 <div className="head">

        <div className="header-group">
                 <a href="./shruti morbale (2).pdf" download="">
                  <button className="dwn"><i className="fa-solid fa-download"></i> &nbsp;Download CV</button>
                </a>

            <div className="shruti"> 
                <img src={img1} alt="Profile Photo"/>
            </div>
            <div className="social-link">
                {/* <!--Github--> */}
                <a href="https://github.com/shrutimorbale">
                    <svg xmlns="http://www.w3.org/2000/svg"  style={{ color: "black" }}  width={30}   height={30}   fill="currentColor"   className="bi bi-github"   viewBox="0 0 16 16" >
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                    </svg>
                </a>

                {/* <!--linkedin--> */}
                <a href="https://www.linkedin.com/in/shruti-morbale-4025a2261">
                    <svg xmlns="http://www.w3.org/2000/svg"  style={{ color: "black"}} width={30}  height={30} fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                    </svg>
                </a>
                {/* <!--twitter--> */}
                <a href="https://x.com/Shruti_2502?t=F7GtyX0CNcA8IA-4kSGYZw&s=09">
                    <svg xmlns="http://www.w3.org/2000/svg" style={{color: "black"}}  width={30} height={30}  fill="currentColor" className="bi bi-twitter-x" viewBox="0 0 16 16"
>
                        <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>
                    </svg>
                </a>

                {/* <!--instagram--> */}
                <a href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=k1wf23g">
                    <svg xmlns="http://www.w3.org/2000/svg" style= {{color :"black"}}  width="16" height="16" fill="currentColor" className="bi bi-instagram" viewBox="0 0 16 16"
 >
                        style=" color:black"  width="16" height="16" fill="currentColor" className="bi bi-instagram" viewBox="0 0 16 16"

                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>
                    </svg>
                </a>
            </div>
        </div>
        <h1>S H R U T I&nbsp;&nbsp;&nbsp;M O R B A L E</h1>
        <h3>J A V A&nbsp;&nbsp;&nbsp;&nbsp;D E V E L O P E R</h3>
        
        <hr className="separator"/>

        <div className="info">
            <h4><i className="fa-solid fa-phone-volume"></i> 7038409006</h4>
            
            <a href="mailto:shrutimorbale@gmail.com">
            <h4> <i className="fa-solid fa-envelope"></i>&nbsp; shrutimorbale@gmail.com</h4>
            </a>

            <h4><i className="fa-solid fa-location-dot"></i>&nbsp; Ichalkaranji, Dist-Kolhapur</h4> 
    </div>

        <hr className="separator"/>

        <div className="main-layout">

            <div className="main-column">
                
                <div className="aboutme">
                    <h3><i className="fa-solid fa-circle-user"></i> A B O U T&nbsp;&nbsp;&nbsp;&nbsp;M E</h3>
                    <p>Looking for an opportunity to work in a creatively challenging environment and utilize my technical abilities and skills towards achieving the goal of the organization.</p>
                    <hr className="separator-content"/>
                </div>
                
                <div className="section-detail">
                    <h3 style={{color: "black"}} className="Education"><i className="fa-solid fa-book-open" ></i> E D U C A T I O N</h3>
                    <h3 style={{color: "black"}} className="degree-title">Master of Computer Applications (CGPA : 8.17)</h3>
                    <h4 style={{color: "grey", textAlign: "center"}} className="university-name">Shivaji University, Kolhapur</h4>
                    <h4 style={{color: "grey", textAlign: "center"}} className="duration">2024 - 2025</h4>

                    <br/><h3 style={{color: "black"}}  className="degree-title">Bachelor of Computer Application (CGPA : 8)</h3>
                    <h4 style={{color:"grey", textAlign: "center"}} className="university-name">Shivaji University, Kolhapur</h4>
                    <h4 style={{color: "grey", textAlign: "center"}} className="duration">2021 - 2023</h4>
                    <hr style={{color: "black"}} className="separator-content"/>
                </div>

                <div className="section-detail">
                    <h3 style={{color: "black"}} className="work"><i className="fa-solid fa-briefcase"></i> W O R K&nbsp;&nbsp;&nbsp;&nbsp;E X P E R I E N C E</h3>
                    <span  style={{color: "black"}} className="company-tag">Noitavoone</span>
                    <h3 style={{color: "black", textAlign: 'center', marginLeft: '40px'}} className="job-title">Intern</h3>
                    <h4 style={{color: "black"}} className="duration">June 2024 - August 2024</h4>
                    <p  style={{color: "black"}}  className="job-description">Developed a complete online beauty bouquite platform where useres can purchase products, book appointments and make online purchase</p>
                    <hr className="separator-content"/>
                </div>

            </div>
                
            <div className="sidebar-column">
                
                <div className="techskill">
                    <h3><i className="fa-solid fa-gear"></i> T E C H&nbsp;&nbsp;&nbsp;&nbsp; S T A C K</h3><br/>
                    <ul className="lang">
                        C, CPP <br/><br/>
                        JAVA <br/><br/>
                        HTML, CSS <br/><br/>
                        Javascript <br/><br/>
                    </ul> 
                    <hr className="separator"/>
                </div>

                <div className="ss">
                    <h3><i className="fa-solid fa-users-gear"></i>&nbsp;  S O F T&nbsp;&nbsp;&nbsp;&nbsp; S K I L L</h3><br/>
                    <ul className="skill">
                        Quick learner<br/><br/>
                        Positive Attitude<br/><br/>
                        Leadership<br/><br/>
                        Flexible and Adaptable<br/><br/>
                    </ul>
                    <hr className="separator"/>
                 </div>

                <div className="bhasa">
                    <h3><i className="fa-solid fa-language"></i>&nbsp;L A N G U A G E S </h3><br/>
                    <ul className="appu">
                        English,&nbsp;&nbsp;
                        Marathi,&nbsp;&nbsp;
                        Hindi&nbsp;&nbsp;
                    </ul>
                </div>

            </div>
        </div>
         <hr className="separator"/>
            <h3  style={{color: 'black'}} className="project"><i className="fa-solid fa-code"></i> P R O J E C T S</h3>
            <div className="projects-grid">
        <div className="card">
            <img src={img_pro1} alt="project ss"/>
            <h3 style={{color: "black"}}>Portfolio</h3>
            <a href="https://github.com/shrutimorbale/portfolio">
            <button style={{width: '200px'}} className="btn1">Source Code</button>
            </a>
            <a href=" https://portfoilo-shruti.netlify.app/">
            <button className="btn2">Live Project</button>
            </a>
        </div>

        <div className="card card1">
            <img src={img_pro2} alt="project ss"/>
            <h3 style={{color: "black"}}>Employee Management System</h3>
            <a href="https://github.com/shrutimorbale/Employee_project">
            <button className="btn1">Source Code</button>
            </a>
            <a href="https://employee-managemet-sys.netlify.app/">
            <button className="btn2">Live Project</button>
            </a>
        </div>

        <div className="card card2">
            <img src={img_pro3} alt="project ss"/>
            <h3 style={{color: "black"}}>Food website</h3>
            <a href=" https://github.com/shrutimorbale/bs-p2">
            <button className="btn1">Source Code</button>
            </a>

            <a href="https://bs-project2.netlify.app/">
            <button className="btn2">Live Project</button>
            </a>
        </div>

        

        <div className="card card4">
            <img src={img_pro4} alt="project ss"/>
            <h3 style={{color: "black"}}>Attendance App</h3>
            <a href=" ">
            <button className="btn1">Source Code</button>
            </a>

            <a href=" ">
            <button className="btn2">Live Project</button>
            </a>
        </div>

        <div className="card card5">
            <img src="./pro2.png" alt="project ss"/>
            <h3 style={{color: 'black'}}>To do App</h3>
            <a href=" ">
            <button className="btn1">Source Code</button>
            </a>

            <a href=" ">
            <button className="btn2">Live Project</button>
            </a>
        </div>
    </div>
    <div className="Contact">
                    <h2>Contact Me</h2>
                    <form>
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" placeholder="Your name" required/>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="Your email" required/>
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="4" placeholder="Your message" required></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
    </div>

        </div>
    );
}
export default Index;